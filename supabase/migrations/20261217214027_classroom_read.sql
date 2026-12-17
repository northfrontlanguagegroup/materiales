-- A STABLE RPC runs in a read-only PostgREST transaction. Validate the
-- enrollment against the same snapshot without acquiring a row lock.
create or replace function private.nf_classroom() returns jsonb language plpgsql stable
security definer set search_path='' as $$
declare
  uid uuid := private.nf_verified_session();
  payload jsonb;
begin
  select c.materials || jsonb_build_object('isAdmin',e.is_admin) into payload
    from private.nf_classrooms c join private.nf_enrollments e on e.group_code=c.group_code
    where e.student=uid and e.active;
  if not found then raise exception 'NF_CATALOG'; end if;
  return payload;
end $$;

