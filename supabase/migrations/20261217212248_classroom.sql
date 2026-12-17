-- Course resources stay in the database. No shared classroom passwords,
-- contacts or meeting codes are needed by the pilot.
create table private.nf_classrooms (
  group_code text primary key,
  materials jsonb not null check (jsonb_typeof(materials)='object'
    and materials ?& array['group','books','exams']
    and materials#>>'{group,id}'=group_code
    and not (materials->'group' ? 'clave')),
  published_at timestamptz not null default now()
);
alter table private.nf_classrooms enable row level security;
revoke all on private.nf_classrooms from public,anon,authenticated;
create function private.nf_classroom() returns jsonb language plpgsql stable
security definer set search_path='' as $$
declare
  uid uuid := private.nf_student();
  payload jsonb;
begin
  select c.materials into payload
    from private.nf_classrooms c join public.student_profiles p on p.group_code=c.group_code
    where p.user_id=uid;
  if not found then raise exception 'NF_CATALOG'; end if;
  return payload;
end $$;
create function public.nf_classroom() returns jsonb language sql stable
security invoker set search_path='' as $$
  select private.nf_classroom()
$$;
revoke all on function private.nf_classroom(),public.nf_classroom() from public,anon;
grant execute on function private.nf_classroom(),public.nf_classroom() to authenticated;
