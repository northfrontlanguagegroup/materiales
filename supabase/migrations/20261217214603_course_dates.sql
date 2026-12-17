-- Restore the last activity of the destination course for both records.
create or replace function private.nf_move_course(uid uuid,origin text,destination text)
returns void language plpgsql security invoker set search_path='' as $$
declare
  old_book private.nf_notebooks;
  old_game private.nf_career;
  prior private.nf_course_history;
begin
  if uid is null then return; end if;
  select * into strict old_book from private.nf_notebooks where student=uid for update;
  select * into old_game from private.nf_career where student=uid for update;
  insert into private.nf_course_history(student,group_code,notebook,journey,saved_at)
    values(uid,origin,old_book.data,jsonb_build_object('trip',old_game.data->'trip',
           'skills',coalesce(old_game.data->'skills','{}')),greatest(old_book.updated_at,old_game.updated_at))
    on conflict(student,group_code) do update set notebook=excluded.notebook,journey=excluded.journey,saved_at=excluded.saved_at;
  select * into prior from private.nf_course_history where student=uid and group_code=destination;
  update private.nf_notebooks set data=coalesce(prior.notebook,'{}'),revision=revision+1,
    updated_at=coalesce(prior.saved_at,now()) where student=uid;
  update private.nf_career set course=case when destination in ('g2','g3','g4','av') then destination else 'individual' end,
    data=data||coalesce(prior.journey,'{"trip":null,"skills":{}}'::jsonb), revision=revision+1,
    updated_at=coalesce(prior.saved_at,now()) where student=uid;
  update public.student_profiles set group_code=destination,updated_at=now() where user_id=uid;
end $$;
