begin;
insert into private.nf_edition_markers values('g3',repeat('a',64)),('g2',repeat('b',64));
insert into private.nf_editions(course,lesson,edition)
select 'g3',68,jsonb_build_object('ref','mock','title','Inspection','goal','Compare','scene','Practice',
 'challenge','Role-play','model','One','cards',to_jsonb(array_fill(0,array[6])),'exam',to_jsonb(array_fill(0,array[20])));
do $$
begin
  if has_table_privilege('anon','private.nf_editions','select') or
     has_table_privilege('authenticated','private.nf_edition_markers','select') then
    raise exception 'Unexpected direct grant'; end if;
  set local role anon;
  if public.nf_shared_lessons('g3',repeat('a',64))#>>'{68,title}' is distinct from 'Inspection'
     or public.nf_shared_lessons('g3',repeat('b',64))<>'{}'::jsonb
     or public.nf_shared_lessons('g2',repeat('b',64))<>'{}'::jsonb
     or public.nf_shared_lessons('g3',null)<>'{}'::jsonb then
    raise exception 'Mixed course editions'; end if;
end $$;
rollback;
