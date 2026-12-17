begin;
do $$
begin
  begin
    insert into auth.users(id,email) values('00000000-0000-4000-8000-000000000039','absent@example.invalid');
    raise exception 'expected membership check';
  exception when raise_exception then if sqlerrm<>'NF_ENROLLMENT' then raise; end if; end;
end $$;
insert into private.nf_enrollments(email,group_code) values('pilot39@example.invalid','g3');
insert into auth.users(id,email,email_confirmed_at)
 values('00000000-0000-4000-8000-000000000039','pilot39@example.invalid',now());
insert into auth.sessions(id,user_id,created_at) values
 ('10000000-0000-4000-8000-000000000039','00000000-0000-4000-8000-000000000039',now()),
 ('20000000-0000-4000-8000-000000000039','00000000-0000-4000-8000-000000000039',now());
set local role authenticated;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000039","session_id":"10000000-0000-4000-8000-000000000039"}',true);
select public.nf_open('Ruta39',null,true);
select public.nf_profile('edit',0,'Ruta del Sol',3);
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000039","session_id":"20000000-0000-4000-8000-000000000039"}',true);
do $$ declare r jsonb; begin
  r:=public.nf_open('Otro','g3',false);
  if not (r @> '{"name":"Ruta del Sol","badge":3}') then raise exception 'profile not saved';end if;
  if not (public.nf_profile('read',null,null,null) @> '{"others":1,"revision":1}') then raise exception 'count';end if;
  begin
    perform public.nf_profile('edit',0,'Prueba',1);
    raise exception 'stale profile';
  exception when raise_exception then if sqlerrm<>'NF_PROFILE_CONFLICT' then raise;end if; end;
  begin
    perform public.nf_profile('edit',1,'Prueba',6);
    raise exception 'unexpected badge';
  exception when raise_exception then if sqlerrm<>'NF_PROFILE' then raise;end if; end;
  if not (public.nf_profile('others',null,null,null) @> '{"others":0}') then raise exception 'session closure';end if;
end $$;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000039","session_id":"10000000-0000-4000-8000-000000000039"}',true);
do $$ begin
  begin
    perform public.nf_open('Ruta39',null,true);
    raise exception 'closed device still active';
  exception when raise_exception then if sqlerrm<>'NF_SESSION' then raise;end if;end;
end $$;
rollback;
