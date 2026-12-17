-- Only the Edge function can start or consume a registration. No browser
-- role can read a challenge binding or grant itself enrollment.
create table private.nf_signup_groups (
  group_code text primary key check (group_code in ('g2','g3','g4','av')),
  proof text not null check (proof ~ '^[a-f0-9]{64}$')
);
create table private.nf_signup_requests (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  purpose text not null check(purpose in ('signup','recover')),
  course text,
  binding text not null default replace(gen_random_uuid()::text,'-',''),
  enrollment_version bigint,
  created_at timestamptz not null default clock_timestamp(),
  expires_at timestamptz not null default clock_timestamp()+interval '10 minutes'
);
alter table private.nf_signup_groups enable row level security;
alter table private.nf_signup_requests enable row level security;
revoke all on private.nf_signup_groups,private.nf_signup_requests from public,anon,authenticated,service_role;

-- Defense in depth for the game dictionaries, already private and accessible
-- to players only through the server's checked career_step handler.
alter table private.nf_routes enable row level security;
alter table private.nf_cards enable row level security;
alter table private.nf_vocabulary enable row level security;
alter table private.nf_prices enable row level security;

create function private.nf_registration(p_action text,p_input jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  addr text:=lower(btrim(p_input->>'email'));
  operation text:=p_input->>'purpose';
  course_id text:=p_input->>'group';
  nickname text:=btrim(p_input->>'alias');
  challenge private.nf_signup_requests;
  enrollment private.nf_enrollments;
  existing uuid;
  confirmed boolean;
  response jsonb;
begin
  if jsonb_typeof(p_input) is distinct from 'object' or octet_length(p_input::text)>2048 then
    return '{"ok":false,"error":"invalid"}';
  end if;
  if p_action='status' then
    return jsonb_build_object('ok',true,'groups',(select count(*) from private.nf_signup_groups
      join private.nf_classrooms using(group_code)));
  end if;
  if p_action='start' then
    if addr is null or length(addr)>254 or length(split_part(addr,'@',1))>64 or
       addr !~ '^[^@[:space:][:cntrl:]]+@[^@[:space:][:cntrl:]]+[.][^@[:space:][:cntrl:]]+$' then
      return '{"ok":false,"error":"email"}';
    end if;
    if operation='signup' then
      if not exists(select 1 from private.nf_signup_groups g
          join private.nf_classrooms c using(group_code)
          where g.group_code=course_id and g.proof=p_input->>'groupProof') then
        return '{"ok":false,"error":"group"}';
      end if;
    elsif operation='recover' then
      course_id:=null;
    else
      return '{"ok":false,"error":"invalid"}';
    end if;
    -- Keep membership private until a valid, server-verified code is redeemed.
    delete from private.nf_signup_requests r where r.expires_at<=clock_timestamp();
    select * into enrollment from private.nf_enrollments e where e.email=addr;
    insert into private.nf_signup_requests(email,purpose,course,enrollment_version)
       values(addr,operation,course_id,enrollment.version)
       on conflict(email) do update set id=excluded.id, binding=excluded.binding,
         created_at=excluded.created_at,expires_at=excluded.expires_at,
         purpose=excluded.purpose,course=excluded.course,enrollment_version=excluded.enrollment_version
       where private.nf_signup_requests.created_at <= clock_timestamp()-interval '60 seconds'
       returning * into challenge;
    if not found then return '{"ok":false,"error":"wait"}';end if;
    return jsonb_build_object('ok',true,'challenge',challenge.id,'binding',challenge.binding);
  end if;
  if p_action is null or p_action not in ('check','cancel','complete') or
     coalesce(p_input->>'challenge','') !~ '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$' then
    return '{"ok":false,"error":"invalid"}';
  end if;
  select * into challenge from private.nf_signup_requests r
    where r.id=(p_input->>'challenge')::uuid for update;
  if not found or challenge.expires_at<=clock_timestamp() then
    return '{"ok":false,"error":"expired"}';
  end if;
  response:=jsonb_build_object('ok',true,'email',challenge.email,'purpose',challenge.purpose,'group',challenge.course);
  if p_action='check' then return response||jsonb_build_object('binding',challenge.binding);end if;
  if p_input->>'binding' is distinct from challenge.binding then return '{"ok":false,"error":"invalid"}';end if;
  delete from private.nf_signup_requests where id=challenge.id;
  if p_action='cancel' then return '{"ok":true}';end if;

  -- Recheck the current enrollment, even if it changed during verification.
  addr:=challenge.email;
  select * into enrollment from private.nf_enrollments e where e.email=addr for update;
  if enrollment.is_admin then return '{"ok":false,"error":"owner"}';end if;
  if enrollment.active is false then return '{"ok":false,"error":"blocked"}';end if;
  if enrollment.version is distinct from challenge.enrollment_version then
    return '{"ok":false,"error":"enrollment"}';
  end if;
  select u.id, u.email_confirmed_at is not null into existing,confirmed
    from auth.users u where lower(u.email)=addr;
  if challenge.purpose='recover' then
    if existing is null or not confirmed or enrollment.email is null or
       (enrollment.student is not null and enrollment.student<>existing) then
      return '{"ok":false,"error":"enrollment"}';
    end if;
    update private.nf_sessions set closed=true where student=existing and not closed;
    return response||jsonb_build_object('userId',existing,'group',enrollment.group_code);
  end if;
  if enrollment.student is not null or existing is not null then
    return '{"ok":false,"error":"exists"}';
  end if;
  if nickname is null or length(nickname) not between 2 and 28 or nickname ~ '[[:cntrl:]]' then
    return '{"ok":false,"error":"invalid"}';
  end if;
  if not exists(select 1 from private.nf_signup_groups where group_code=challenge.course)
    or (enrollment.email is not null and enrollment.group_code<>challenge.course) then
    return '{"ok":false,"error":"enrollment"}';
  end if;
  if enrollment.email is null then
    -- The existing Auth trigger still requires an active enrollment. Never
    -- replace or reactivate a row the teacher inserted concurrently.
    insert into private.nf_enrollments(email,group_code,label)
      values(addr,challenge.course,nickname) on conflict do nothing;
    if not found then return '{"ok":false,"error":"enrollment"}';end if;
  end if;
  return response;
end $$;
revoke all on function private.nf_registration(text,jsonb) from public,anon,authenticated;
grant usage on schema private to service_role;
grant execute on function private.nf_registration(text,jsonb) to service_role;
create function public.nf_registration(p_action text,p_input jsonb)
returns jsonb language sql security invoker set search_path='' as $$
  select private.nf_registration(p_action,p_input)
$$;
revoke all on function public.nf_registration(text,jsonb) from public,anon,authenticated;
grant execute on function public.nf_registration(text,jsonb) to service_role;
