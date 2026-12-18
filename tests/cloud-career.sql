-- Disposable PostgreSQL only. Two devices, two test students, no real mail.
begin;
insert into auth.users(id,email,email_confirmed_at) values
 ('00000000-0000-4000-8000-000000000017','career17@example.com',now()),
 ('00000000-0000-4000-8000-000000000028','career28@example.com',now());
insert into private.nf_enrollments(email,group_code) values
 ('career17@example.com','g3'),('career28@example.com','g2');
insert into auth.sessions(id,user_id) values
 ('00000000-0000-4000-8000-00000000000a','00000000-0000-4000-8000-000000000017'),
 ('00000000-0000-4000-8000-00000000000b','00000000-0000-4000-8000-000000000017'),
 ('00000000-0000-4000-8000-00000000000c','00000000-0000-4000-8000-000000000028');
set local role authenticated;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000017","session_id":"00000000-0000-4000-8000-00000000000a"}',true);
select public.nf_open('Ruta17','g3',true);
select public.career_step(0,'{"type":"start","route":0,"queue":[{"id":"radio0"},{"id":"dot0"},{"id":"dot5","dispatch":"priority"},{"id":"dot4"},{"id":"dock0"}]}');
select public.career_step(1,'{"type":"answer","edition":"class-1","id":"radio0","answer":"pounds"}');

-- The second browser can finish the first browser's exact trip.
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000017","session_id":"00000000-0000-4000-8000-00000000000b"}',true);
select public.nf_open('Ruta17','g3',true);
do $$
declare
  s jsonb := public.career_step(0,'{"type":"read"}');
  stop jsonb;
  tests jsonb := '[
    {"type":"answer","edition":"class-1","id":"dot0","answer":"I have five hours left.","intent":"Horas disponibles"},
    {"type":"answer","edition":"class-1","id":"dot5","answer":"It is a right turn sign.","intent":"Nombrar la señal"},
    {"type":"answer","edition":"class-1","id":"dot4","answer":"Could you speak more slowly, please?","intent":"Pedir que hable más despacio"},
    {"type":"answer","edition":"class-1","id":"dock0","answer":"headed"},
    {"type":"deliver"}
  ]';
begin
  if s#>>'{career,trip,done}' is distinct from '1' or s#>>'{career,trip,queue,0,id}' is distinct from 'dot0'
    then raise exception 'resume failed'; end if;
  begin
    perform public.career_step(1,'{"type":"answer","edition":"class-1","id":"radio0","answer":"pounds"}');
    raise exception 'stale update accepted';
  exception when sqlstate 'PT409' then null; end;
  begin
    perform public.career_step(2,'{"type":"deliver"}');
    raise exception 'incomplete delivery accepted';
  exception when raise_exception then if sqlerrm<>'trip_incomplete' then raise; end if; end;
  for i in 1..2 loop
    if i=2 then
      s := public.career_step(7,'{"type":"start","route":0,"queue":[{"id":"radio0"},{"id":"dot0"},{"id":"dot5"},{"id":"dot4"},{"id":"dock0"}]}');
      s := public.career_step(8,'{"type":"answer","edition":"class-1","id":"radio0","answer":"pounds"}');
    end if;
    for stop in select jsonb_array_elements(tests) loop
      s := public.career_step((s->>'revision')::integer,stop);
    end loop;
    if not (s->'career' @> '{"coins":50,"xp":50,"trips":1,"paidCities":[0],"trip":null}') then
      raise exception 'expected a single payment for both trips: %',s;
    end if;
  end loop;
  begin
    perform public.career_step(14,'{"type":"shop","parts":{"Rines":2}}');
    raise exception 'purchase before practice';
  exception when raise_exception then if sqlerrm<>'practice_required' then raise; end if; end;
  for stop in select jsonb_array_elements('[
    {"type":"part","bit":1,"prompt":"cofre","answer":"Hood"},
    {"type":"part","bit":2,"prompt":"Hood","answer":"cofre"},
    {"type":"part","bit":2,"prompt":"Hood","answer":"cofre"},
    {"type":"part","bit":1,"prompt":"rin","answer":"Wheel rim"},
    {"type":"part","bit":2,"prompt":"Wheel rim","answer":"rin"},
    {"type":"shop","parts":{"Rines":2},"unit":"NF-17"},
    {"type":"shop","parts":{"Rines":0}},
    {"type":"shop","parts":{"Rines":2}}
  ]') loop
    s := public.career_step((s->>'revision')::integer,stop);
  end loop;
  if not (s->'career' @> '{"coins":20,"xp":60,"unit":"NF-17","parts":{"Rines":2},"unlocked":{"Rines":[2]}}')
    then raise exception 'bad workshop balance %',s; end if;
  begin
    perform public.career_step(22,'{"type":"shop","parts":{"Modelo":7}}');
    raise exception 'overspent';
  exception when raise_exception then if sqlerrm<>'insufficient_coins' then raise; end if; end;
end $$;

-- Switching accounts gives a fresh save. New students practice and correct a missed stop.
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000028","session_id":"00000000-0000-4000-8000-00000000000c"}',true);
select public.nf_open('Ruta28','g2',true);
do $$
declare
  s jsonb := public.career_step(0,'{"type":"read"}');
  stop jsonb;
begin
  if not (s->'career' @> '{"coins":0,"xp":0,"trips":0,"unlocked":{},"trip":null}')
     or s#>'{career,unlocked}' <> '{}' then raise exception 'account isolation failed'; end if;
  for stop in select jsonb_array_elements('[
    {"type":"start","route":0,"queue":[{"id":"radio0"},{"id":"r1"},{"id":"r2"},{"id":"dock"},{"id":"dock0"}]},
    {"type":"answer","edition":"class-1","id":"radio0","answer":"pounds"},
    {"type":"answer","edition":"class-1","id":"r1","answer":"The truck carries the load."},
    {"type":"answer","edition":"class-1","id":"r2","answer":"No, I am not driving right now."},
    {"type":"answer","edition":"class-1","id":"dock","answer":"my MERCHANDISE is auto parts","typed":true},
    {"type":"answer","edition":"class-1","id":"dock0","answer":"understand"},
    {"type":"answer","edition":"class-1","id":"radio0","answer":"warehouse"},
    {"type":"deliver"}
  ]') loop
    s := public.career_step((s->>'revision')::integer,stop);
  end loop;
  if not (s->'career' @> '{"xp":45,"coins":40,"trips":1,"streak":0,"trip":null}')
    then raise exception 'retry payout failed %',s; end if;
end $$;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000017","session_id":"00000000-0000-4000-8000-00000000000a"}',true);
do $$
begin
  if not (public.career_step(0,'{"type":"read"}') @>
      '{"revision":22,"career":{"xp":60,"coins":20,"unlocked":{"Rines":[2]},"parts":{"Rines":2}}}')
    then raise exception 'purchases missing on original device'; end if;
end $$;
reset role;
do $$
begin
  if (select count(*) from public.reward_ledger where user_id='00000000-0000-4000-8000-000000000017')<>3 then
    raise exception 'replayed award recorded in ledger';
  end if;
end $$;
rollback;
