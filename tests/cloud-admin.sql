-- Local transactional test. Fictitious identities, no email, no external calls.
begin;
insert into private.nf_classrooms(group_code,materials)
select code, jsonb_build_object(
  'group', jsonb_build_object('id',code,'nombre','Test '||code,'nivel','Inicial',
    'grabaciones',jsonb_build_array(jsonb_build_object(
      'n',1,'t','Test lesson','f','1 ene 2026','u','https://drive.google.com/file/d/'||code||'/view'))),
  'books','{}'::jsonb,'exams','{}'::jsonb)
from (values ('test_a'),('test_b')) v(code);

insert into private.nf_enrollments(email,group_code,is_admin)
  values('teacher-59@example.invalid','test_a',true);
insert into auth.users(id,email,email_confirmed_at,raw_user_meta_data)
  values('00000000-0000-4000-8000-000000000059','teacher-59@example.invalid',now(),'{"is_admin":false}');
insert into auth.sessions(id,user_id,created_at) values
  ('10000000-0000-4000-8000-000000000059','00000000-0000-4000-8000-000000000059',now());

create function pg_temp.expect_admin_error(action text, payload jsonb, expected text)
returns void language plpgsql as $$
begin
  begin
    perform public.nf_admin(action,payload);
  exception when others then
    if sqlerrm = expected then return; end if;
    raise;
  end;
  raise exception 'Expected % for %', expected,action;
end $$;

set local role authenticated;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000059","session_id":"10000000-0000-4000-8000-000000000059"}',true);
do $$
declare
  invite jsonb := '{"email":"student-59@example.invalid","name":"Ruta59","group":"test_a"}';
  result jsonb;
begin
  if has_function_privilege('anon','public.nf_admin(text,jsonb)','execute') then
    raise exception 'Unexpected anonymous access';
  end if;
  perform public.nf_open('Teacher59',null,false);
  if public.nf_classroom()->'isAdmin' is distinct from 'true'::jsonb then
    raise exception 'Administrator navigation missing';
  end if;
  perform pg_temp.expect_admin_error('suspend','{"email":"teacher-59@example.invalid","version":0}','NF_PROTECTED');
  perform pg_temp.expect_admin_error('add',invite||'{"is_admin":true}','NF_INPUT');
  perform pg_temp.expect_admin_error('add',invite||'{"group":"missing_59"}','NF_GROUP');
  result:=public.nf_admin('add',invite);
  if (result @> '{"email":"student-59@example.invalid","group":"test_a","active":true}') is not true
     or result->>'version' is null then raise exception 'Incomplete pending enrollment'; end if;
  perform pg_temp.expect_admin_error('add',invite,'NF_DUPLICATE');
  result:=public.nf_admin('list','{}');
  if (result @> '{"groups":[{"id":"test_a"},{"id":"test_b"}],"students":[{"email":"student-59@example.invalid","group":"test_a","active":true}]}') is not true
    then raise exception 'New enrollment not listed'; end if;
end $$;
reset role;

-- Only the server-side enrollment role matters, regardless of profile metadata.
insert into auth.users(id,email,email_confirmed_at,raw_user_meta_data)
  values('00000000-0000-4000-8000-000000000060','student-59@example.invalid',now(),
    '{"is_admin":true,"isAdmin":true,"role":"admin"}');
insert into auth.sessions(id,user_id,created_at)
select (n||'0000000-0000-4000-8000-000000000060')::uuid,
       '00000000-0000-4000-8000-000000000060',now()
from generate_series(1,4) n;

set local role authenticated;
do $$
declare
  teacher constant text := '{"sub":"00000000-0000-4000-8000-000000000059","session_id":"10000000-0000-4000-8000-000000000059"}';
  first_device constant text := '{"sub":"00000000-0000-4000-8000-000000000060","session_id":"10000000-0000-4000-8000-000000000060","user_metadata":{"is_admin":true,"isAdmin":true,"role":"admin"}}';
  second_device constant text := '{"sub":"00000000-0000-4000-8000-000000000060","session_id":"20000000-0000-4000-8000-000000000060"}';
  third_device constant text := '{"sub":"00000000-0000-4000-8000-000000000060","session_id":"30000000-0000-4000-8000-000000000060"}';
  fourth_device constant text := '{"sub":"00000000-0000-4000-8000-000000000060","session_id":"40000000-0000-4000-8000-000000000060"}';
  target constant jsonb := '{"email":"student-59@example.invalid"}';
  book_a constant jsonb := '{"done":["test_a"],"recent":"test_a","positions":{"test_a":{"tab":"exam","section":0}},
    "notes":{"test_a":"X_PRIVATE_NOTE_A"},"repairs":{"test_a":{"ids":[2,4,11]}},
    "cabinScores":{"68":3},"routeScore":5,"g3Trip":{"rounds":[{"done":5},{"done":1},{"done":0}],"best":[4,null,null]},
    "advanced":{"words":{"v1":2,"v2":-1,"v3":1},"best12":10,"course":{"best12":11}},
    "results":{"test_a":{"attempts":2,"best":80,"last":{"correct":9,"points":60,"detail":[{"answer":"X_PRIVATE_ANSWER"}]}}}}';
  book_b constant jsonb := '{"stars":["test_b"],"notes":{"test_b":"X_PRIVATE_NOTE_B"}}';
  result jsonb;
  change jsonb;
  old_change jsonb;
begin
  perform set_config('request.jwt.claims',first_device,true);
  result:=public.nf_open('Ruta59','test_a',true);
  if public.nf_classroom()->'isAdmin' is distinct from 'false'::jsonb then
    raise exception 'Unexpected administrator navigation';
  end if;
  perform pg_temp.expect_admin_error('list','{}','NF_FORBIDDEN');
  perform pg_temp.expect_admin_error('detail',target,'NF_FORBIDDEN');
  perform pg_temp.expect_admin_error('suspend',target||'{"version":0}','NF_FORBIDDEN');
  perform public.nf_save((result->>'revision')::bigint,book_a);
  perform public.career_step(0,'{"type":"start","route":0,
    "queue":[{"id":"radio0"},{"id":"r1"},{"id":"r2"},{"id":"dock"},{"id":"dock0"}]}');

  perform set_config('request.jwt.claims',teacher,true);
  result:=public.nf_admin('detail',target);
  if (result @> '{"student":{"email":"student-59@example.invalid","group":"test_a","studied":1,"exams":1,"average":80},
       "courses":[{"id":"test_a","lessons":[{"n":1,"best":80,"latest":60,"attempts":2,"studied":true,
          "review":3,"favorite":false,"recent":true,"visited":true}],"trip":{"route":0,"count":5},
          "practice":{"route":5,"cabins":{"68":3},"dotDone":6,"advancedBest":10,"courseBest":11,
          "words":{"mastered":1,"review":1}}}]}') is not true
     or result::text like '%X_PRIVATE_%' or public.nf_admin('list','{}')::text like '%X_PRIVATE_%'
    then raise exception 'Missing course or disclosure of private content'; end if;
  change:=target||jsonb_build_object('version',result#>'{student,version}');
  perform pg_temp.expect_admin_error('move',change||'{"group":"missing_59"}','NF_GROUP');
  result:=public.nf_admin('move',change||'{"group":"test_b"}');
  if result->>'group' is distinct from 'test_b' then raise exception 'First move'; end if;
  perform pg_temp.expect_admin_error('suspend',change,'NF_CONFLICT');

  perform set_config('request.jwt.claims',first_device,true);
  begin
    perform public.nf_classroom();
    raise exception 'Old session live after move';
  exception when raise_exception then if sqlerrm<>'NF_SESSION' then raise; end if; end;
  perform set_config('request.jwt.claims',second_device,true);
  result:=public.nf_open('Ruta59','test_b',false);
  if result->>'group' is distinct from 'test_b' or result->'data' is distinct from '{}'::jsonb
    or public.nf_classroom()#>>'{group,id}' is distinct from 'test_b'
    or public.career_step(0,'{"type":"read"}')#>'{career,trip}' is distinct from 'null'::jsonb
    then raise exception 'Wrong catalog or notebook overlaid on new course'; end if;
  perform public.nf_save((result->>'revision')::bigint,book_b);

  perform set_config('request.jwt.claims',teacher,true);
  result:=public.nf_admin('detail',target);
  if (result->'courses' @> '[{"id":"test_a","current":false,"lessons":[{"best":80}],"trip":{"route":0}},
      {"id":"test_b","current":true,"lessons":[{"favorite":true,"studied":false}]}]') is not true
    or result::text like '%X_PRIVATE_%'
    then raise exception 'History missing or private material exposed'; end if;
  change:=target||jsonb_build_object('version',result#>'{student,version}');
  result:=public.nf_admin('suspend',change);
  if result->'active' is distinct from 'false'::jsonb then raise exception 'Suspend'; end if;
  old_change:=change;
  change:=target||jsonb_build_object('version',result->'version');
  perform pg_temp.expect_admin_error('restore',old_change,'NF_CONFLICT');

  perform set_config('request.jwt.claims',second_device,true);
  begin
    perform public.nf_classroom();
    raise exception 'Existing session active during suspension';
  exception when raise_exception then if sqlerrm<>'NF_SESSION' then raise; end if; end;
  perform set_config('request.jwt.claims',third_device,true);
  begin
    perform public.nf_open('Ruta59',null,false);
    raise exception 'New session accepted during suspension';
  exception when raise_exception then if sqlerrm not in ('NF_ENROLLMENT','NF_SESSION') then raise; end if; end;

  perform set_config('request.jwt.claims',teacher,true);
  result:=public.nf_admin('restore',change);
  if result->'active' is distinct from 'true'::jsonb then raise exception 'Restore'; end if;
  perform set_config('request.jwt.claims',second_device,true);
  begin
    perform public.nf_open('Ruta59',null,false);
    raise exception 'Closed session revived after restore';
  exception when raise_exception then if sqlerrm<>'NF_SESSION' then raise; end if; end;
  perform set_config('request.jwt.claims',third_device,true);
  result:=public.nf_open('Ruta59','test_b',false);
  if result->'data' is distinct from book_b then raise exception 'Lost B after restore'; end if;

  perform set_config('request.jwt.claims',teacher,true);
  result:=public.nf_admin('detail',target);
  change:=target||jsonb_build_object('version',result#>'{student,version}');
  perform public.nf_admin('move',change||'{"group":"test_a"}');
  perform set_config('request.jwt.claims',fourth_device,true);
  result:=public.nf_open('Ruta59','test_a',false);
  if result->'data' is distinct from book_a then raise exception 'Lost A on return'; end if;
  if (public.career_step(0,'{"type":"read"}')#>'{career,trip}' @> '{"route":0,"count":5}') is not true then
    raise exception 'Lost journey on return';
  end if;
  perform set_config('request.jwt.claims',teacher,true);
  result:=public.nf_admin('detail',target);
  if (result->'history' @> '[{"action":"add"},{"action":"move","from":"test_a","to":"test_b"},
      {"action":"suspend"},{"action":"restore"},{"action":"move","from":"test_b","to":"test_a"}]') is not true
    then raise exception 'Incomplete enrollment history'; end if;
end $$;
reset role;
select 'admin' as passed;
rollback;
