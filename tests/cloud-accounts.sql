begin;
insert into private.nf_enrollments(email,group_code) values
('ruta17@example.com','g3'),('ruta28@example.com','g4');
insert into auth.users(id,email,email_confirmed_at) values
('00000000-0000-4000-8000-000000000017','ruta17@example.com',now()),
('00000000-0000-4000-8000-000000000028','ruta28@example.com',null);
insert into auth.sessions(id,user_id)
select ('10000000'||substr(id::text,9))::uuid,id from auth.users where id in ('00000000-0000-4000-8000-000000000017','00000000-0000-4000-8000-000000000028');
create function pg_temp.reject(cmd text, why text) returns void language plpgsql as $$
begin
  begin execute cmd;
  exception when others then
    if sqlerrm = why or sqlstate = why then return; end if;
    raise;
  end;
  raise exception 'Expected rejection %',why;
end $$;
set local role authenticated;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000017","session_id":"10000000-0000-4000-8000-000000000017"}',true);
select pg_temp.reject($q$select public.nf_open('Ruta17','g4',true)$q$,'NF_ENROLLMENT');
select public.nf_open('Ruta17',null,true);
select public.nf_save(0,'{"done":["a"],"notes":{"a":"Hola"}}');
select pg_temp.reject($q$select public.nf_save(0,'{}')$q$,'NF_CONFLICT');
select pg_temp.reject($q$select public.nf_save(1,'{"career":{"coins":123}}')$q$,'NF_DATA');
select pg_temp.reject($q$select * from private.nf_notebooks$q$,'42501');
select pg_temp.reject($q$select * from public.reward_ledger$q$,'42501');
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000028","session_id":"10000000-0000-4000-8000-000000000028"}',true);
select pg_temp.reject($q$select public.nf_open('Ruta28',null,true)$q$,'NF_SESSION');
reset role;
update auth.users set email_confirmed_at=now() where email='ruta28@example.com';
set local role authenticated;
do $$ declare r jsonb; begin
  r:=public.nf_open('Ruta28',null,false);
  if r->'data'<>'{}' or r->>'group'<>'g4' or (r->>'expiresAt')::timestamptz<>now()+interval '12 hours' then raise exception 'isolation'; end if;
end $$;
select public.nf_close();
select pg_temp.reject($q$select public.nf_open('Ruta28',null,true)$q$,'NF_SESSION');
reset role;
insert into auth.sessions(id,user_id) select '20000000-0000-4000-8000-000000000017',id from auth.users where email='ruta17@example.com';
set local role authenticated;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000017","session_id":"20000000-0000-4000-8000-000000000017"}',true);
do $$ declare r jsonb; begin
  r:=public.nf_open('Other Alias',null,true);
  if r#>>'{data,notes,a}' is distinct from 'Hola' or r->>'name'<>'Ruta17'
    or (r->>'expiresAt')::timestamptz<>now()+interval '720 hours' then raise exception 'restore'; end if;
end $$;
reset role;
update private.nf_sessions set expires_at=now() where student='00000000-0000-4000-8000-000000000017';
set local role authenticated;
select pg_temp.reject($q$select public.nf_open('Ruta17',null,true)$q$,'NF_SESSION');
select pg_temp.reject($q$select public.nf_save(1,'{}')$q$,'NF_SESSION');
rollback;
