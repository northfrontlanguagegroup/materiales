-- Transactional fixtures. No student data or confirmation mail.
begin;
insert into private.nf_classrooms(group_code,materials) values
 ('pilot_a','{"group":{"id":"pilot_a"},"books":{},"exams":{}}'),
 ('pilot_b','{"group":{"id":"pilot_b"},"books":{},"exams":{}}');
insert into private.nf_enrollments(email,group_code) values('pilot49@example.invalid','pilot_a');
insert into auth.users(id,email,email_confirmed_at) values
 ('00000000-0000-4000-8000-000000000049','pilot49@example.invalid',now());
insert into auth.sessions(id,user_id,created_at) values
 ('10000000-0000-4000-8000-000000000049','00000000-0000-4000-8000-000000000049',now());
set local role authenticated;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000049","session_id":"10000000-0000-4000-8000-000000000049"}',true);
select public.nf_open('Ruta49',null,false);
do $$
begin
  if (public.nf_classroom()#>>'{group,id}') is distinct from 'pilot_a' then raise exception 'Wrong group'; end if;
  perform public.nf_close();
  begin
    perform public.nf_classroom();
    raise exception 'Closed session still active';
  exception when raise_exception then if sqlerrm<>'NF_SESSION' then raise;end if;end;
end $$;
reset role;
select 'classroom' as passed;
rollback;
