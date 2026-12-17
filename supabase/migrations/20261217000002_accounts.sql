-- One approved class per pilot account. Only NorthFront administrators
-- provision an address; neither group codes nor user metadata grant access.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
create table private.nf_enrollments (
  email text primary key check (email=lower(btrim(email)) and position('@' in email)>1),
  group_code text not null check (group_code ~ '^[A-Za-z0-9_-]{1,48}$'),
  active boolean not null default true,
  student uuid unique references auth.users(id) on delete set null
);
create table private.nf_sessions (
  sid uuid primary key references auth.sessions(id) on delete cascade,
  student uuid not null references auth.users(id) on delete cascade,
  expires_at timestamptz not null,
  closed boolean not null default false
);
create table private.nf_notebooks (
  student uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 0,
  data jsonb not null default '{}',
  updated_at timestamptz not null default now()
);
revoke all on all tables in schema private from public, anon, authenticated;
-- Reading through the API must also honor enrollment and session lifetime.
revoke all on public.student_profiles,public.student_progress,public.reward_ledger from public,anon,authenticated;

alter table private.nf_enrollments enable row level security;
alter table private.nf_sessions enable row level security;
alter table private.nf_notebooks enable row level security;
create index nf_sessions_student_idx on private.nf_sessions(student);
-- The project is dedicated to the pilot. Refuse uninvited Auth registrations
-- before an account or an email is issued. Recheck on every classroom call.
create function private.nf_invited() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  if not exists(select 1 from private.nf_enrollments e
       where e.email=lower(new.email) and e.active and e.student is null)
  then raise exception 'NF_ENROLLMENT'; end if;
  return new;
end $$;
revoke all on function private.nf_invited() from public,anon,authenticated;
create trigger nf_invited before insert on auth.users for each row execute function private.nf_invited();

create function private.nf_student() returns uuid language plpgsql stable
security definer set search_path='' as $$
declare student_id uuid := auth.uid();
begin
  if not exists (
    select 1 from private.nf_sessions t
    join auth.sessions s on s.id=t.sid and s.user_id=t.student
    join auth.users u on u.id=t.student
    join private.nf_enrollments e on e.student=t.student and e.email=lower(u.email)
    join public.student_profiles p on p.user_id=t.student and p.group_code=e.group_code
    where t.student=student_id and t.sid=(auth.jwt()->>'session_id')::uuid
      and e.active and u.email_confirmed_at is not null and not t.closed
      and t.expires_at>now() and (s.not_after is null or s.not_after>now())
  ) then raise exception 'NF_SESSION'; end if;
  return student_id;
end $$;
revoke all on function private.nf_student() from public, anon, authenticated;

create function private.nf_open(p_alias text,p_group text,p_remember boolean)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  uid uuid := auth.uid();
  session_id uuid := (auth.jwt()->>'session_id')::uuid;
  address text;
  since timestamptz;
  enrollment private.nf_enrollments;
  nickname text := btrim(coalesce(p_alias,''));
  output jsonb;
begin
  select lower(u.email),s.created_at into address,since
    from auth.users u join auth.sessions s on s.user_id=u.id
    where u.id=uid and s.id=session_id and u.email_confirmed_at is not null
    and (s.not_after is null or s.not_after>now());
  if not found then raise exception 'NF_SESSION'; end if;
  select * into enrollment from private.nf_enrollments e where e.email=address and e.active for update;
  if not found or (enrollment.student is not null and enrollment.student<>uid)
    or (p_group is not null and enrollment.group_code<>p_group)
    then raise exception 'NF_ENROLLMENT'; end if;
  if char_length(nickname) not between 2 and 28 or nickname ~ '[[:cntrl:]]' then nickname:='Operador'; end if;
  update private.nf_enrollments set student=uid where email=address and student is null;
  insert into public.student_profiles(user_id,display_name,group_code)
    values(uid,nickname,enrollment.group_code) on conflict do nothing;
  insert into private.nf_sessions(sid,student,expires_at)
    values(session_id,uid,since+case when p_remember then interval '720 hours' else interval '12 hours' end)
    on conflict do nothing;
  perform private.nf_student();
  insert into private.nf_notebooks(student) values(uid) on conflict do nothing;
  select jsonb_build_object('name',p.display_name,'badge',p.badge,'group',p.group_code,'data',n.data,
    'revision',n.revision,'expiresAt',t.expires_at,'userId',uid) into output
    from public.student_profiles p join private.nf_notebooks n on n.student=p.user_id
    join private.nf_sessions t on t.student=p.user_id and t.sid=session_id
    where p.user_id=uid;
  return output;
end $$;

-- Personal study notes and self-assessments only. A notebook is not proof
-- of a score or purchase and can never credit coins or XP.
create function private.nf_save(p_revision bigint,p_data jsonb)
returns bigint language plpgsql security definer set search_path='' as $$
declare
  uid uuid := private.nf_student();
  next_revision bigint;
begin
  if p_data is null or jsonb_typeof(p_data)<>'object' or octet_length(p_data::text)>524288
     or (p_data - array['stars','done','recent','notes','positions','publications',
             'results','drafts','repairs','routeScore','cabinScores','g3Trip','advanced']) <> '{}'::jsonb
     or exists (select 1 from jsonb_each(p_data) kv where jsonb_typeof(kv.value) <>
       case when kv.key in ('stars','done') then 'array' when kv.key='recent' then 'string'
           when kv.key='routeScore' then 'number' else 'object' end)
  then raise exception 'NF_DATA'; end if;
  update private.nf_notebooks set data=p_data,revision=revision+1,updated_at=now()
    where student=uid and revision=p_revision returning revision into next_revision;
  if not found then raise exception 'NF_CONFLICT'; end if;
  return next_revision;
end $$;
create function private.nf_close() returns void language sql security definer set search_path='' as $$
  update private.nf_sessions set closed=true where student=auth.uid() and sid=(auth.jwt()->>'session_id')::uuid
$$;
revoke all on function private.nf_open(text,text,boolean),private.nf_save(bigint,jsonb),private.nf_close() from public,anon;
grant execute on function private.nf_open(text,text,boolean),private.nf_save(bigint,jsonb),private.nf_close() to authenticated;

-- The Data API exposes only invoker wrappers. Authenticated callers may run
-- the checked routines in the unexposed schema, never access its tables.
grant usage on schema private to authenticated;
create function public.nf_open(p_alias text,p_group text,p_remember boolean)
returns jsonb language sql security invoker set search_path='' as $$
  select private.nf_open(p_alias,p_group,p_remember)
$$;
create function public.nf_save(p_revision bigint,p_data jsonb)
returns bigint language sql security invoker set search_path='' as $$
  select private.nf_save(p_revision,p_data)
$$;
create function public.nf_close() returns void language sql security invoker set search_path='' as $$
  select private.nf_close()
$$;
revoke all on function public.nf_open(text,text,boolean), public.nf_save(bigint,jsonb), public.nf_close() from public,anon;
grant execute on function public.nf_open(text,text,boolean), public.nf_save(bigint,jsonb), public.nf_close() to authenticated;
