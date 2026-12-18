-- Student-facing study editions only, independent of admin data, original
-- source documents, and the teacher's private reference library.
create table private.nf_editions (
  course text not null check (course in ('g2','g3','g4','av','individual')),
  lesson integer not null check(lesson>0), edition jsonb not null
    check(jsonb_typeof(edition)='object' and edition ?& array['ref','title','goal','scene','cards','challenge','model','exam']
       and jsonb_array_length(edition->'exam')=20 and jsonb_array_length(edition->'cards')>=5),
  primary key(course,lesson)
);
create table private.nf_edition_markers (
  course text primary key, marker text not null check(marker ~ '^[a-f0-9]{64}$')
);
alter table private.nf_editions enable row level security;
alter table private.nf_edition_markers enable row level security;
revoke all on private.nf_editions,private.nf_edition_markers from public,anon,authenticated,service_role;

-- As in the Muse classroom, the group marker is public. It selects a shared
-- student edition only. It can never read a private account or teacher data.
create function private.nf_shared_lessons(p_course text,p_marker text) returns jsonb
language sql stable security definer set search_path='' as $$
  select coalesce(jsonb_object_agg(d.lesson,d.edition),'{}'::jsonb)
  from private.nf_editions d join private.nf_edition_markers m on m.course=d.course
  where m.course=p_course and m.marker=p_marker
$$;
create function public.nf_shared_lessons(p_course text,p_marker text) returns jsonb
language sql stable security invoker set search_path=''
return private.nf_shared_lessons(p_course,p_marker);
revoke all on function private.nf_shared_lessons(text,text),public.nf_shared_lessons(text,text) from public;
grant execute on function private.nf_shared_lessons(text,text),public.nf_shared_lessons(text,text) to anon,authenticated;

create or replace function private.nf_classroom() returns jsonb language plpgsql stable
security definer set search_path='' as $$
declare
  uid uuid := private.nf_verified_session();
  payload jsonb;
begin
  select c.materials || jsonb_build_object('isAdmin',e.is_admin)
    || coalesce((select jsonb_build_object('editions',jsonb_object_agg(d.lesson,d.edition))
       from private.nf_editions d where d.course=e.group_code having count(*)>0),'{}'::jsonb) into payload
    from private.nf_classrooms c join private.nf_enrollments e on e.group_code=c.group_code
    where e.student=uid and e.active;
  if not found then raise exception 'NF_CATALOG'; end if;
  return payload;
end $$;
