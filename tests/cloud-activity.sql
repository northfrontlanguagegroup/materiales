-- Synthetic identities in a single rolled-back transaction. Use tests/cloud-run.mjs.
begin;
insert into private.nf_classrooms(group_code,materials)
select id,jsonb_build_object(
  'group',jsonb_build_object('id',id,'nombre','Group '||id,'nivel','Inicial',
    'grabaciones',jsonb_build_array(jsonb_build_object('n',1,'t','First lesson',
      'f','1 ene 2026','u','https://drive.google.com/file/d/'||id||'/view'))),
  'books','{}'::jsonb,'exams','{}'::jsonb)
from (values ('act_a'),('act_b')) f(id);

insert into private.nf_enrollments(email,group_code,is_admin) values
  ('teach@example.invalid','act_a',true), ('first@example.invalid','act_a',false),
  ('other@example.invalid','act_b',false), ('pending@example.invalid','act_b',false);
insert into auth.users(id,email,email_confirmed_at,raw_user_meta_data) values
  ('00000000-0000-4000-8000-000000000011','teach@example.invalid',now(),'{}'),
  ('00000000-0000-4000-8000-000000000012','first@example.invalid',now(),'{"is_admin":true}'),
  ('00000000-0000-4000-8000-000000000013','other@example.invalid',now(),'{}');
insert into auth.sessions(id,user_id)
select ('10000000-0000-4000-8000-0000000000'||n)::uuid,('00000000-0000-4000-8000-0000000000'||n)::uuid
from generate_series(11,13) n;

-- An imported timestamp falls on the previous calendar day in Matamoros.
insert into private.nf_activity_log(student,group_code,kind,at,enriched)
values ('00000000-0000-4000-8000-000000000012','act_a','login','2020-01-02 02:00:00+00',true);

create function pg_temp.act_as(n integer) returns void language sql as $$
  select set_config('request.jwt.claims',jsonb_build_object(
    'sub','00000000-0000-4000-8000-0000000000'||n,'role','authenticated',
    'session_id','10000000-0000-4000-8000-0000000000'||n,
    'user_metadata','{"is_admin":true,"role":"admin"}'::jsonb)::text,true)
$$;
create function pg_temp.expect_activity_error(action text,payload jsonb,expected text)
returns void language plpgsql as $$
begin
  begin
    perform public.nf_activity(action,payload);
  exception when others then
    if sqlerrm=expected then return; end if;
    raise;
  end;
  raise exception 'Expected % for % %',expected,action,payload;
end $$;

set local role authenticated;
do $$
declare
  today date := (clock_timestamp() at time zone 'America/Matamoros')::date;
  period jsonb := jsonb_build_object('from',today-1,'to',today);
  bad jsonb; report jsonb; payload jsonb; response jsonb; bundle jsonb;
  visit jsonb := '{"kind":"lesson","lesson":1,"id":"c09ac9cf-f91e-4be0-a6a5-791fcf3aafde"}';
begin
  if has_function_privilege('anon','public.nf_activity(text,jsonb)','execute') or
     has_function_privilege('authenticated','private.nf_activity_report(jsonb)','execute') or
     has_function_privilege('authenticated','private.nf_record_activity(uuid,text,jsonb)','execute') or
     exists (select from pg_class c join pg_namespace n on n.oid=c.relnamespace
       where n.nspname='private' and c.relname in ('nf_activity_log','nf_active_time','nf_activity_start','nf_active_meter')
       and (not c.relrowsecurity or has_table_privilege('authenticated',c.oid,'SELECT,INSERT,UPDATE,DELETE')
           or has_table_privilege('anon',c.oid,'SELECT,INSERT,UPDATE,DELETE'))) then
    raise exception 'Direct access to journal tables or internal helpers';
  end if;
  perform pg_temp.act_as(11);
  perform public.nf_open('Teacher',null,false);
  perform pg_temp.expect_activity_error('track',jsonb_build_object('items',jsonb_build_array(visit)),'NF_FORBIDDEN');
  perform pg_temp.expect_activity_error('report',jsonb_build_object('from',today,'to',today-1),'NF_DATA');
  perform pg_temp.expect_activity_error('report',period||'{"before":-5}','NF_DATA');
  perform pg_temp.expect_activity_error('report',period||'{"from":"2026-02-30"}','NF_DATA');
  perform pg_temp.expect_activity_error('report',period||'{"notes":true}','NF_DATA');

  perform pg_temp.act_as(12);
  response:=public.nf_open('Student',null,false);
  perform public.nf_open('Student',null,false); -- reload, same session
  perform pg_temp.expect_activity_error('report',period,'NF_FORBIDDEN');
  perform pg_temp.expect_activity_error('report',period||'{"email":"other@example.invalid"}','NF_FORBIDDEN');
  perform public.nf_save((response->>'revision')::bigint,
    '{"notes":{"act_a":"SECRET_NOTE"},"drafts":{"act_a":{"answer":"SECRET_ANSWER"}}}');
  for bad in select value from jsonb_array_elements('[
    {"kind":"login"},{"kind":"logout"},{"kind":"reward"},{"kind":"custom"},
    {"id":"no-uuid"},{"kind":"lesson","lesson":-2},{"kind":"lesson","lesson":"1"},{"lesson":1234},
    {"kind":"pulse","duration":-1},{"kind":"pulse","duration":31},
    {"kind":"exam_start","attempt":1},{"kind":"practice"},
    {"kind":"exam_submit","attempt":4,"score":90,"duration":5,"run":"1981cfbc-aabd-428b-9029-a6f3617f8852"},
    {"kind":"exam_submit","attempt":1,"score":101,"duration":5,"run":"1981cfbc-aabd-428b-9029-a6f3617f8852"},
    {"kind":"practice_submit","duration":86401,"score":100,"run":"1981cfbc-aabd-428b-9029-a6f3617f8852"},
    {"email":"other@example.invalid"},{"group":"act_b"},{"at":"2026-01-01"},{"answer":"SECRET_ANSWER"}
  ]') loop
    payload:=(case when bad->>'kind'='pulse' then visit-'lesson' else visit end)||bad;
    perform pg_temp.expect_activity_error('track',jsonb_build_object('items',jsonb_build_array(payload)),'NF_DATA');
  end loop;
  perform pg_temp.expect_activity_error('track','{"items":[{"kind":"lesson","lesson":1}]}','NF_DATA');
  perform pg_temp.expect_activity_error('track','{"items":[]}','NF_DATA');
  perform pg_temp.expect_activity_error('track',jsonb_build_object('items',jsonb_build_array(visit,visit||'{"lesson":0}')),'NF_DATA');
  select jsonb_build_object('items',jsonb_agg(visit)) into payload from generate_series(1,17);
  perform pg_temp.expect_activity_error('track',payload,'NF_DATA');

  select jsonb_build_object('items',jsonb_agg(value||jsonb_build_object('id',gen_random_uuid()))) into bundle
    from jsonb_array_elements('[
      {"kind":"lesson","lesson":1},{"kind":"video","lesson":1},{"kind":"book","lesson":1},
      {"kind":"pulse","duration":15},
      {"kind":"exam_start","lesson":1,"attempt":1,"run":"ff00d605-8465-47b6-8b16-dbde246c7400"},
      {"kind":"exam_pause","lesson":1,"attempt":1,"run":"ff00d605-8465-47b6-8b16-dbde246c7400","duration":5},
      {"kind":"exam_resume","lesson":1,"attempt":1,"run":"ff00d605-8465-47b6-8b16-dbde246c7400"},
      {"kind":"exam_submit","lesson":1,"attempt":1,"run":"ff00d605-8465-47b6-8b16-dbde246c7400","duration":12,"score":80},
      {"kind":"exam_start","lesson":1,"attempt":2,"run":"1031b98f-6dc7-4b89-856e-055f46934f2c"},
      {"kind":"exam_abandon","lesson":1,"attempt":2,"run":"1031b98f-6dc7-4b89-856e-055f46934f2c","duration":4},
      {"kind":"practice","lesson":1,"run":"48851a5b-a30c-4efe-8a93-60c602a7af87"},
      {"kind":"practice_submit","lesson":1,"run":"48851a5b-a30c-4efe-8a93-60c602a7af87","duration":7,"score":20},
      {"kind":"career"}
    ]');
  if public.nf_activity('track',bundle)->>'inserted' is distinct from '12' then
    raise exception 'Every valid event except pulses must be inserted';
  end if;
  if public.nf_activity('track',bundle)->>'inserted' is distinct from '0' then
    raise exception 'Retry after a lost response duplicated events';
  end if;
  perform public.nf_activity('track',jsonb_build_object('items',jsonb_build_array(
    bundle#>'{items,7}'||jsonb_build_object('id',gen_random_uuid())))); -- same submission, different event ID

  perform pg_temp.act_as(13);
  perform public.nf_open('Other student',null,false);
  perform public.nf_activity('track',jsonb_build_object('items',jsonb_build_array(visit)));
  perform public.nf_close();
  perform pg_temp.expect_activity_error('track',bundle,'NF_SESSION');

  perform pg_temp.act_as(11);
  report:=public.nf_activity('report',period);
  if (report @> '{
    "groups":[{"id":"act_a"},{"id":"act_b"}],
    "students":[
      {"group":"act_a","email":"first@example.invalid","logins":1,"days":1,"classes":1,"books":1,"seconds":15,"online":true,
       "started":2,"paused":1,"abandoned":1,"exams":1,"average":80,"practice":1,"career":1},
      {"group":"act_b","email":"other@example.invalid","logins":1,"classes":1,"online":false,"exams":0},
      {"group":"act_b","email":"pending@example.invalid","registered":false,"logins":0}],
    "comparison":[{"group":"act_a","classes":1,"exams":1,"average":80},
                  {"group":"act_b","classes":1,"exams":0}],
    "events":[{"kind":"exam_submit","group":"act_a","lesson":1,"score":80,"attempt":1,"duration":17,"title":"First lesson"},
              {"kind":"practice_submit","group":"act_a","score":20},{"kind":"logout","group":"act_b"}]}') is not true
    then raise exception 'Incomplete, duplicate or misplaced activity %',report; end if;
  if report::text ~ 'SECRET_|teach@example|10000000-0000|drive.google.com' or
     report->'events' @> '[{"kind":"pulse"}]' then raise exception 'Private data or pulses in report'; end if;
  report:=public.nf_activity('report',period||'{"group":"act_b"}');
  if jsonb_array_length(report->'students')<>2 or exists(select from jsonb_array_elements(report->'events') e where e->>'group'<>'act_b')
    then raise exception 'Group filter leaked another student'; end if;
  report:=public.nf_activity('report',period||'{"email":"first@example.invalid"}');
  if jsonb_array_length(report->'students')<>1 or not (report->'events' @> '[{"kind":"exam_submit"}]') or
     exists(select from jsonb_array_elements(report->'events') e where e->>'group'<>'act_a')
    then raise exception 'Student filtering failed'; end if;
  report:=public.nf_activity('report',jsonb_build_object('from',today-4,'to',today-3));
  if jsonb_array_length(report->'events')<>0 or report->'students' @> '[{"exams":1}]'
    then raise exception 'Date range ignored'; end if;
  report:=public.nf_activity('report','{"from":"2020-01-01","to":"2020-01-01"}');
  if (report->'events' @> '[{"kind":"login","enriched":true,"email":"first@example.invalid"}]') is not true
    then raise exception 'Historical entry has the wrong local day or source'; end if;

  -- The server limits requests even if identifiers repeat. A cursor only
  -- pages the chronology, never the aggregate counts.
  perform pg_temp.act_as(12);
  for i in 1..5 loop
    select jsonb_build_object('items',jsonb_agg(visit||jsonb_build_object('id',gen_random_uuid())))
      into payload from generate_series(1,16);
    perform public.nf_activity('track',payload);
  end loop;
  perform pg_temp.expect_activity_error('track',payload,'NF_LIMIT');
  perform pg_temp.act_as(11);
  report:=public.nf_activity('report',period);
  response:=public.nf_activity('report',period||jsonb_build_object('before',report->'next'));
  if jsonb_array_length(report->'events')<>60 or report->>'next' is null
    or jsonb_array_length(response->'events')<1 or response->>'next' is not null
    or (response#>>'{events,0,id}')::bigint >= (report->>'next')::bigint
    or report->'students' is distinct from response->'students' then
    raise exception 'Overlapping pages or incomplete activity summary';
  end if;

  response:=public.nf_admin('detail','{"email":"first@example.invalid"}');
  perform public.nf_admin('suspend',jsonb_build_object('email','first@example.invalid','version',response#>'{student,version}'));
  perform pg_temp.act_as(12);
  perform pg_temp.expect_activity_error('track',bundle,'NF_SESSION');
  perform pg_temp.expect_activity_error('report',period,'NF_SESSION');
end $$;
reset role;
insert into public.reward_ledger(user_id,event_key,xp_delta,coin_delta)
values ('00000000-0000-4000-8000-000000000013','SECRET_REWARD_ID',5,2);
set local role authenticated;
do $$
declare
  d date:=(clock_timestamp() at time zone 'America/Matamoros')::date;
  period jsonb:=jsonb_build_object('from',d-1,'to',d);
  report jsonb;
begin
  perform pg_temp.act_as(11);
  report:=public.nf_activity('report',period||'{"email":"other@example.invalid"}');
  if report::text like '%SECRET_REWARD_ID%' or
    (report->'events' @> '[{"kind":"reward","group":"act_b"}]') is not true then
    raise exception 'Server reward missing or contained private metadata';
  end if;
  report:=public.nf_activity('report',period||'{"email":"first@example.invalid"}');
  if (report->'students' @> '[{"active":false,"online":false,"classes":81}]') is not true then
    raise exception 'Suspension left the student online or erased prior counts';
  end if;
end $$;
reset role;
rollback;
