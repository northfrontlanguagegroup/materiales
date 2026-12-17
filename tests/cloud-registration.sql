-- Disposable PostgreSQL fixtures only. The Edge handler verifies the email code
-- between check and complete. No mail, external identity service or live users.
begin;
insert into private.nf_classrooms(group_code,materials)
select id, jsonb_build_object('group',jsonb_build_object('id',id,'nombre',id,'grabaciones','[]'::jsonb),
                             'books','{}'::jsonb,'exams','{}'::jsonb)
from (values ('g2'),('g3')) t(id);
insert into private.nf_signup_groups(group_code,proof)
values ('g2',repeat('2',64)),('g3',repeat('3',64));

insert into private.nf_enrollments(email,group_code,is_admin)
select alias||'@example.invalid','g3',alias='owner'
from unnest(array['owner','moved','paused','pending','learner','unconfirmed','inactive','changed','otherclass']) alias;
update private.nf_enrollments set group_code='g2' where email='otherclass@example.invalid';
insert into auth.users(email,email_confirmed_at)
select email,case when email<>'unconfirmed@example.invalid' then now() end
from private.nf_enrollments where email in
('owner@example.invalid','learner@example.invalid','unconfirmed@example.invalid','inactive@example.invalid');
update private.nf_enrollments e set student=u.id,active=e.email<>'inactive@example.invalid'
  from auth.users u where e.email=u.email and e.email like '%@example.invalid';

insert into auth.sessions(user_id) select id from auth.users where email='learner@example.invalid';
insert into private.nf_sessions(sid,student,expires_at)
select s.id,s.user_id,now()+interval '1 hour' from auth.sessions s join auth.users u on u.id=s.user_id
where u.email='learner@example.invalid';

do $$
declare principal text; relation text;
begin
  foreach principal in array array['anon','authenticated'] loop
    if has_function_privilege(principal,'public.nf_registration(text,jsonb)','execute') then
      raise exception '% may call the registration backend',principal;
    end if;
    foreach relation in array array['private.nf_signup_groups','private.nf_signup_requests'] loop
      if has_table_privilege(principal,relation,'select,insert,update,delete') or
         not (select relrowsecurity from pg_class where oid=relation::regclass) then
        raise exception 'Unexpected client grant or missing RLS for %',relation;
      end if;
    end loop;
  end loop;
end $$;

-- Preserve request IDs while the teacher updates the enrollment. These helper
-- functions use the caller's permissions just like the real API.
create temporary table flows(label text primary key, request jsonb) on commit drop;
grant select,insert on flows to service_role;
create function pg_temp.call_registration(step text, payload jsonb, allowed boolean) returns jsonb
language plpgsql as $$
declare response jsonb;
begin
  if current_user<>'service_role' then raise exception 'Wrong test role'; end if;
  response:=public.nf_registration(step,payload);
  if response->'ok' is distinct from to_jsonb(allowed) or
     (not allowed and nullif(response->>'error','') is null) then
    raise exception 'Unexpected registration decision for % (wanted %, got %, error %)',
      step,allowed,response->>'ok',response->>'error';
  end if;
  return response;
end $$;
create function pg_temp.signup(label text) returns jsonb language sql as $$
  select jsonb_build_object('email',label||'@example.invalid','purpose','signup',
    'group','g3','groupProof',repeat('3',64))
$$;

set local role service_role;
select set_config('request.jwt.claims','{"role":"service_role"}',true);
do $$
declare label text; v jsonb; request jsonb;
begin
  perform pg_temp.call_registration('check','{"challenge":"bad-id"}',false);
  perform pg_temp.call_registration('start',pg_temp.signup('wrong')||jsonb_build_object('groupProof',repeat('2',64)),false);
  perform pg_temp.call_registration('start',pg_temp.signup('individual')||'{"group":"individual"}',false);
  foreach label in array array['fresh','moved','paused','pending','expired','mismatch','otherclass',
      'changed','resend','cancelled','owner'] loop
    v:=pg_temp.call_registration('start',pg_temp.signup(label),true);
    if (v->>'challenge')::uuid is null or coalesce(v->>'binding','') !~ '^[0-9a-f]{32}$' then
      raise exception 'Missing registration ID or private binding for %',label;
    end if;
    request:=jsonb_build_object('challenge',v->'challenge','binding',v->'binding','alias','Test Student');
    insert into flows values(label,request);
    v:=pg_temp.call_registration('check',jsonb_build_object('challenge',request->'challenge'),true);
    if v->'binding' is distinct from request->'binding' or v->>'email' is distinct from label||'@example.invalid'
        or (v @> '{"purpose":"signup","group":"g3"}') is not true then
      raise exception 'Verification lost its identity for %',label;
    end if;
  end loop;
  perform pg_temp.call_registration('start',pg_temp.signup('fresh'),false);
end $$;
reset role;
do $$
begin
  if exists(select 1 from private.nf_enrollments where email='fresh@example.invalid') then
    raise exception 'Registration inserted a student before verification';
  end if;
end $$;
update private.nf_enrollments set group_code='g2',version=version+1 where email='moved@example.invalid';
-- Even if the final group is unchanged, a suspension and reactivation
-- between sending and receiving the code must invalidate the old request.
update private.nf_enrollments set version=version+2 where email='changed@example.invalid';
update private.nf_signup_requests set created_at=now()-interval '90 seconds' where email='resend@example.invalid';
update private.nf_enrollments set active=false,version=version+1 where email='paused@example.invalid';
update private.nf_signup_requests set expires_at=now()-interval '1 second' where email='expired@example.invalid';

set local role service_role;
do $$
declare rec record; v jsonb; request jsonb;
begin
  for rec in select * from flows loop
    request:=rec.request;
    if rec.label='mismatch' then request:=request||jsonb_build_object('binding',replace(gen_random_uuid()::text,'-','')); end if;
    if rec.label='cancelled' then
      perform pg_temp.call_registration('cancel',request,true);
    elsif rec.label='resend' then
      v:=pg_temp.call_registration('start',pg_temp.signup('resend'),true);
      if v->'binding'=request->'binding' or v->'challenge'=request->'challenge' then
        raise exception 'Resend reused verification data';
      end if;
      perform pg_temp.call_registration('cancel',v-'ok',true);
    elsif rec.label in ('fresh','pending') then
      v:=pg_temp.call_registration('complete',request,true);
      if (v @> '{"purpose":"signup","group":"g3"}') is not true
        or v->>'email' is distinct from rec.label||'@example.invalid' then
        raise exception 'Verification returned wrong group or address';
      end if;
      perform pg_temp.call_registration('check',jsonb_build_object('challenge',request->'challenge'),false);
    end if;
    -- Including replays of successful requests.
    perform pg_temp.call_registration('complete',request,false);
  end loop;
end $$;
reset role;

do $$
begin
  if (select count(*) from private.nf_enrollments where active and not is_admin and group_code='g3'
     and email in ('pending@example.invalid','fresh@example.invalid'))<>2 or
    exists(select 1 from private.nf_enrollments where email in ('mismatch@example.invalid','expired@example.invalid','resend@example.invalid','cancelled@example.invalid')
      or (email='moved@example.invalid' and group_code<>'g2') or (email='paused@example.invalid' and active)) then
    raise exception 'Incorrect roster after confirmation';
  end if;
end $$;
-- The verified student can now register in Auth and gets a student profile on first login.
insert into auth.users(id,email,email_confirmed_at) values
  ('00000000-0000-4000-8000-000000000061','fresh@example.invalid',now());
insert into auth.sessions(id,user_id) values
  ('10000000-0000-4000-8000-000000000061','00000000-0000-4000-8000-000000000061');
set local role authenticated;
select set_config('request.jwt.claims','{"role":"authenticated","sub":"00000000-0000-4000-8000-000000000061","session_id":"10000000-0000-4000-8000-000000000061"}',true);
do $$
begin
  if public.nf_open('Test Student','g3',false)->>'group' is distinct from 'g3' then
    raise exception 'New profile has wrong course';
  end if;
  if public.nf_classroom()->'isAdmin' is distinct from 'false'::jsonb then
    raise exception 'New profile has wrong permissions';
  end if;
end $$;
reset role;

-- Only a confirmed, active student can recover. The endpoint may intentionally
-- defer an eligibility error until after email verification.
set local role service_role;
select set_config('request.jwt.claims','{"role":"service_role"}',true);
do $$
declare label text; v jsonb; payload jsonb;
begin
  v:=pg_temp.call_registration('start',pg_temp.signup('fresh'),true);
  perform pg_temp.call_registration('complete',(v-'ok')||'{"alias":"Duplicate"}',false);
  foreach label in array array['learner','owner','inactive','unconfirmed','unknown'] loop
    payload:=jsonb_build_object('purpose','recover','email',label||'@example.invalid');
    v:=public.nf_registration('start',payload);
    if v->'ok'='true'::jsonb then
      payload:=jsonb_build_object('challenge',v->'challenge','binding',v->'binding','alias','');
      v:=public.nf_registration('complete',payload);
    end if;
    if label='learner' then
      if (v @> '{"ok":true,"purpose":"recover","email":"learner@example.invalid","group":"g3"}') is not true
        or (v->>'userId')::uuid is null then raise exception 'Verified user could not recover'; end if;
      insert into flows values('recovered',v);
      perform pg_temp.call_registration('complete',payload,false);
    elsif v->'ok' is distinct from 'false'::jsonb or v ? 'userId' then
      raise exception 'Recovery unexpectedly authorized for %',label;
    end if;
  end loop;
end $$;
reset role;
do $$
begin
  if exists(select 1 from private.nf_sessions s join auth.users u on u.id=s.student
    where u.email='learner@example.invalid' and not s.closed) then
    raise exception 'Former classroom session open after password recovery';
  end if;
  if (select request->>'userId' from flows where label='recovered') is distinct from
     (select id::text from auth.users where email='learner@example.invalid') then
    raise exception 'Recovery targeted a different user';
  end if;
end $$;
rollback;
