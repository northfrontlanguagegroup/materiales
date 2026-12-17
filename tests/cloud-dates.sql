-- A group change must not assign another group's activity date to a returning student.
begin;
do $$
declare
  pupil uuid := '00000000-0000-4000-8000-000000000032';
  old_date timestamptz := '2026-01-02T12:00:00Z';
  newer_date timestamptz := '2026-01-06T12:00:00Z';
begin
  insert into private.nf_enrollments(email,group_code) values('dates32@example.invalid','g3');
  insert into auth.users(id,email,email_confirmed_at) values(pupil,'dates32@example.invalid',now());
  insert into private.nf_notebooks(student,data,updated_at) values(pupil,'{}',old_date);
  insert into private.nf_career(student,course,data,updated_at) values(pupil,'g3','{}',old_date);
  perform private.nf_move_course(pupil,'g3','g2');
  update private.nf_notebooks set updated_at=newer_date where student=pupil;
  update private.nf_career set updated_at=newer_date where student=pupil;
  perform private.nf_move_course(pupil,'g2','g3');
  if (select greatest(n.updated_at,c.updated_at) from private.nf_notebooks n
     join private.nf_career c using(student) where n.student=pupil) is distinct from old_date
    then raise exception 'Previous course date lost'; end if;
  if (select saved_at from private.nf_course_history where student=pupil and group_code='g2')
     is distinct from newer_date then raise exception 'Wrong outgoing save date'; end if;
end $$;
rollback;
