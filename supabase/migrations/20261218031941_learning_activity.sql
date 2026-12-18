-- Keep the journal private. The client sends identifiers and bounded numbers,
-- never lesson URLs, keystrokes, answers, notes, device data or location.
create table private.nf_activity_start (
  singleton boolean primary key default true check(singleton),
  since timestamptz not null default clock_timestamp()
);
insert into private.nf_activity_start default values;
create table private.nf_activity_log (
  id bigint generated always as identity primary key,
  student uuid not null references auth.users(id) on delete cascade,
  group_code text not null, at timestamptz not null default clock_timestamp(),
  kind text not null check(kind in ('login','logout','lesson','book','video','career','reward',
   'practice','practice_submit','exam_start','exam_resume','exam_pause','exam_abandon','exam_submit')),
  lesson integer, score integer check(score between 0 and 100),
  attempt integer check(attempt between 1 and 3), duration integer check(duration between 0 and 86400),
  run uuid, event_id uuid, enriched boolean not null default false,
  unique(student,event_id)
);
create unique index nf_activity_once on private.nf_activity_log(student,run,kind)
 where kind in ('exam_start','exam_submit','practice','practice_submit');
create index nf_activity_order on private.nf_activity_log(at desc,student);
create index nf_activity_recent on private.nf_activity_log(student,at desc);
-- Aggregate time on receipt instead of storing a row for every heartbeat.
create table private.nf_active_time (
  student uuid not null references auth.users(id) on delete cascade,
  group_code text not null, day date not null, seen timestamptz not null,
  seconds integer not null default 0, primary key(student,group_code,day)
);
create table private.nf_active_meter (
  student uuid primary key references auth.users(id) on delete cascade,
  pulse_at timestamptz, recent uuid[] not null default '{}',
  bucket timestamptz, used integer not null default 0
);
alter table private.nf_activity_start enable row level security;
alter table private.nf_activity_log enable row level security;
alter table private.nf_active_time enable row level security;
alter table private.nf_active_meter enable row level security;
revoke all on private.nf_activity_start,private.nf_activity_log,private.nf_active_time,
  private.nf_active_meter from public,anon,authenticated,service_role;

-- Count a session exactly once. Refreshing nf_open reuses the same session.
create function private.nf_activity_signal() returns trigger language plpgsql
security definer set search_path='' as $$
declare who uuid; signal text;
begin
  if tg_table_name='reward_ledger' then
    who:=new.user_id; signal:='reward';
  else
    who:=new.student; signal:=case when tg_op='INSERT' then 'login' else 'logout' end;
  end if;
  insert into private.nf_activity_log(student,group_code,kind)
  select who,e.group_code,signal from private.nf_enrollments e where e.student=who and not e.is_admin;
  return new;
end $$;
revoke all on function private.nf_activity_signal() from public,anon,authenticated;
create trigger nf_open_event after insert on private.nf_sessions
  for each row execute function private.nf_activity_signal();
create trigger nf_close_event after update of closed on private.nf_sessions
  for each row when (new.closed and not old.closed) execute function private.nf_activity_signal();
create trigger nf_reward_event after insert on public.reward_ledger
  for each row execute function private.nf_activity_signal();

create function private.nf_record_activity(uid uuid,code text,items jsonb) returns jsonb
language plpgsql security invoker set search_path='' as $$
declare
  meter private.nf_active_meter;
  ts timestamptz; day_here date;
  item jsonb; k text; event uuid; run_id uuid; n integer; pts integer; dur integer; att integer;
  allowed text[]; lessons jsonb; credited integer; inserted integer:=0; affected integer;
begin
  if jsonb_typeof(items) is distinct from 'array' or jsonb_array_length(items) not between 1 and 16 then
    raise exception 'NF_DATA';
  end if;
  insert into private.nf_active_meter(student) values(uid) on conflict do nothing;
  select * into strict meter from private.nf_active_meter where student=uid for update;
  ts:=clock_timestamp();
  day_here:=(ts at time zone 'America/Matamoros')::date;
  if meter.bucket is null or meter.bucket<=ts-interval '1 minute' then
    meter.used:=0; meter.bucket:=ts;
  end if;
  meter.used:=meter.used+jsonb_array_length(items);
  if meter.used>120 then raise exception 'NF_LIMIT'; end if;
  for item in select value from jsonb_array_elements(items) loop
    k:=item->>'kind';
    if jsonb_typeof(item)<>'object' or k is null or k not in ('pulse','lesson','book','video','career',
       'practice','practice_submit','exam_start','exam_resume','exam_pause','exam_abandon','exam_submit')
       or coalesce(item->>'id','') !~* '^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$' then
      raise exception 'NF_DATA';
    end if;
    event:=(item->>'id')::uuid;
    allowed:=array['id','kind']; n:=null; pts:=null; att:=null; dur:=null; run_id:=null;
    if k not in ('pulse','career') then
      allowed:=array_append(allowed,'lesson');
      n:=private.nf_metric(item->'lesson',9999);
      if lessons is null then
        select coalesce(materials#>'{group,grabaciones}','[]')||coalesce(materials#>'{group,grabacionesGrupo1}','[]')
         into lessons from private.nf_classrooms where group_code=code;
      end if;
      if n is null or n<1 or not exists(select 1 from jsonb_array_elements(lessons) x where x->>'n'=n::text)
        then raise exception 'NF_DATA'; end if;
    end if;
    if k like 'exam%' or k like 'practice%' then
      allowed:=array_append(allowed,'run');
      if coalesce(item->>'run','') !~* '^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$' then
        raise exception 'NF_DATA'; end if;
      run_id:=(item->>'run')::uuid;
      if k like 'exam%' then
        allowed:=array_append(allowed,'attempt');
        att:=private.nf_metric(item->'attempt',3);
        if att is null or att<1 then raise exception 'NF_DATA'; end if;
      end if;
    end if;
    if k in ('exam_submit','practice_submit') then
      allowed:=array_append(allowed,'score');
      pts:=private.nf_metric(item->'score',100);
      if pts is null then raise exception 'NF_DATA'; end if;
    end if;
    if k in ('pulse','exam_pause','exam_abandon','exam_submit','practice_submit') then
      allowed:=array_append(allowed,'duration');
      dur:=private.nf_metric(item->'duration',case when k='pulse' then 30 else 86400 end);
      if dur is null then raise exception 'NF_DATA'; end if;
    end if;
    if (item-allowed)<>'{}'::jsonb then raise exception 'NF_DATA'; end if;
    if k='pulse' then
      if event=any(meter.recent) then continue; end if;
      meter.recent:=array_prepend(event,meter.recent[1:63]);
      -- One budget per student, shared across tabs and devices.
      credited:=least(dur,greatest(0,floor(extract(epoch from ts-coalesce(meter.pulse_at,ts-interval '30 seconds')))::integer));
      meter.pulse_at:=ts;
      insert into private.nf_active_time as t(student,group_code,day,seen,seconds)
        values(uid,code,day_here,ts,credited) on conflict(student,group_code,day)
        do update set seen=ts,seconds=t.seconds+credited;
    else
      insert into private.nf_activity_log(student,group_code,kind,at,lesson,score,attempt,duration,run,event_id)
        values(uid,code,k,ts,n,pts,att,dur,run_id,event) on conflict do nothing;
      get diagnostics affected=row_count;
      inserted:=inserted+affected;
    end if;
  end loop;
  update private.nf_active_meter set pulse_at=meter.pulse_at,recent=meter.recent,
    bucket=meter.bucket,used=meter.used where student=uid;
  return jsonb_build_object('ok',true,'inserted',inserted);
end $$;

create function private.nf_activity_report(p jsonb) returns jsonb
language plpgsql security invoker set search_path='' as $$
declare
  code text:=coalesce(p->>'group',''); addr text:=lower(coalesce(p->>'email',''));
  first_day date; last_day date; first_at timestamptz; until_at timestamptz;
  cursor_id bigint; output jsonb; ts timestamptz:=clock_timestamp();
begin
  if (p-array['from','to','group','email','before'])<>'{}'::jsonb or
     coalesce(p->>'from','') !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' or
     coalesce(p->>'to','') !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' or
     (p->>'before') is not null and p->>'before' !~ '^[1-9][0-9]{0,17}$'
     then raise exception 'NF_DATA'; end if;
  begin
    first_day:=(p->>'from')::date; last_day:=(p->>'to')::date; cursor_id:=(p->>'before')::bigint;
  exception when data_exception then raise exception 'NF_DATA'; end;
  if first_day>last_day or last_day-first_day>3660 then raise exception 'NF_DATA'; end if;
  first_at:=first_day::timestamp at time zone 'America/Matamoros';
  until_at:=(last_day+1)::timestamp at time zone 'America/Matamoros';
  with
    rooms as (select group_code as gid, materials#>>'{group,nombre}' as name from private.nf_classrooms),
    roster as (
      select e.student,e.group_code as gid,e.email,e.active,coalesce(nullif(e.label,''),sp.display_name,e.email) as name,
        latest.seen,latest.login_at,
        coalesce(e.active and latest.seen>=ts-interval '45 seconds' and exists(
          select 1 from private.nf_sessions s join auth.sessions a on s.sid=a.id
          where s.student=e.student and not s.closed and s.expires_at>ts and (a.not_after is null or a.not_after>ts)),false) as online
      from private.nf_enrollments e left join public.student_profiles sp on sp.user_id=e.student
      cross join lateral (
        select greatest((select max(l.at) from private.nf_activity_log l where l.student=e.student and l.kind<>'logout'),
                       (select max(t.seen) from private.nf_active_time t where t.student=e.student)) as seen,
          (select max(l.at) from private.nf_activity_log l where l.student=e.student and l.kind='login') as login_at
      ) latest where not e.is_admin
    ),
    journal as (
      select l.*,r.name,r.email from private.nf_activity_log l join roster r using(student)
      where l.at>=first_at and l.at<until_at
    ),
    facts as (
      select student,group_code,(at at time zone 'America/Matamoros')::date as day,kind,lesson,score,0 as seconds from journal
      union all
      select student,group_code,day,'pulse',null,null,seconds from private.nf_active_time join roster using(student)
        where day between first_day and last_day
    ),
    stats as (
      select case when grouping(student)=0 then student end as uid,
        case when grouping(group_code)=0 then group_code end as gid,
        count(distinct student) filter(where kind<>'logout') as participants,
        count(distinct day) filter(where kind<>'logout') as days,
        sum(seconds) as seconds, count(*) filter(where kind='login') as logins,
        count(*) filter(where kind='lesson') as classes, count(*) filter(where kind='book') as books,
        count(*) filter(where kind='exam_submit') as exams,
        round(avg(score) filter(where kind='exam_submit'),1) as average,
        count(*) filter(where kind='exam_start') as started, count(*) filter(where kind='exam_pause') as paused,
        count(*) filter(where kind='exam_abandon') as abandoned,
        count(*) filter(where kind='practice') as practice, count(*) filter(where kind='career') as career
      from facts group by grouping sets ((student),(group_code),(student,group_code))
    ),
    students as (
      select r.name,r.email,r.gid as "group",r.active,r.student is not null as registered,r.online,
        r.seen as "lastSeen",r.login_at as "lastLogin",coalesce(s.days,0) as days,
        coalesce(s.seconds,0) as seconds,coalesce(s.logins,0) as logins,coalesce(s.classes,0) as classes,
        coalesce(s.books,0) as books,coalesce(s.exams,0) as exams,s.average,coalesce(s.started,0) as started,
        coalesce(s.paused,0) as paused,coalesce(s.abandoned,0) as abandoned,
        coalesce(s.practice,0) as practice,coalesce(s.career,0) as career
      from roster r left join stats s on s.uid=r.student and s.gid is not distinct from nullif(code,'')
      where (addr='' or r.email=addr) and (code='' or r.gid=code or s.uid is not null)
    ),
    comparison as (
      select m.gid as "group",a.students,a.online,coalesce(s.participants,0) as participants,
        coalesce(s.seconds,0) as seconds,coalesce(s.logins,0) as logins,coalesce(s.classes,0) as classes,
        coalesce(s.books,0) as books,coalesce(s.exams,0) as exams,s.average,
        coalesce(s.practice,0) as practice,coalesce(s.career,0) as career
      from rooms m left join stats s on s.gid=m.gid and s.uid is null cross join lateral
        (select count(*) filter(where active and student is not null) as students,
          count(*) filter(where online) as online from roster r where r.gid=m.gid) a
    ),
    page as (
      select * from journal j where (code='' or j.group_code=code) and (addr='' or j.email=addr)
       and (cursor_id is null or j.id<cursor_id) order by j.id desc limit 61
    ),
    entries as (
      select j.id,j.at,j.email,j.name,j.group_code as "group",j.kind,j.lesson,j.enriched,j.score,j.attempt,
        case when j.kind='exam_submit' then j.duration+coalesce((select sum(pause.duration)
          from private.nf_activity_log pause where pause.student=j.student and pause.run=j.run
          and pause.kind='exam_pause' and pause.id<j.id),0) else j.duration end as duration,
        case when j.lesson is not null then (select left(x->>'t',200) from private.nf_classrooms c
          cross join lateral jsonb_array_elements(coalesce(c.materials#>'{group,grabaciones}','[]')||
            coalesce(c.materials#>'{group,grabacionesGrupo1}','[]')) x
          where c.group_code=j.group_code and x->>'n'=j.lesson::text limit 1) end as title
      from page j order by j.id desc limit 60
    )
    select jsonb_build_object('now',ts,'since',(select since from private.nf_activity_start),
      'groups',coalesce((select jsonb_agg(jsonb_build_object('id',gid,'name',name) order by name) from rooms),'[]'),
      'students',coalesce((select jsonb_agg(s order by s.name,s.email) from students s),'[]'),
      'comparison',coalesce((select jsonb_agg(c order by c."group") from comparison c),'[]'),
      'events',coalesce((select jsonb_agg(e order by e.id desc) from entries e),'[]'),
      'next',case when (select count(*) from page)>60 then (select min(id) from entries) end)
    into output;
  return output;
end $$;

create function private.nf_activity(p_action text,p_input jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare uid uuid; enrollment private.nf_enrollments;
begin
  uid:=case when p_action='report' then private.nf_verified_session() else private.nf_student() end;
  select * into strict enrollment from private.nf_enrollments where student=uid and active;
  if jsonb_typeof(p_input) is distinct from 'object' or octet_length(p_input::text)>8192 then
    raise exception 'NF_DATA'; end if;
  if p_action='report' and enrollment.is_admin then
    return private.nf_activity_report(p_input);
  elsif p_action='track' and not enrollment.is_admin then
    if (p_input-'items')<>'{}'::jsonb then raise exception 'NF_DATA'; end if;
    return private.nf_record_activity(uid,enrollment.group_code,p_input->'items');
  end if;
  raise exception 'NF_FORBIDDEN';
end $$;
create function public.nf_activity(p_action text,p_input jsonb) returns jsonb
language sql security invoker set search_path='' as $$
  select private.nf_activity(p_action,p_input)
$$;
revoke all on function private.nf_activity_report(jsonb),private.nf_record_activity(uuid,text,jsonb)
  from public,anon,authenticated;
revoke all on function private.nf_activity(text,jsonb),public.nf_activity(text,jsonb) from public,anon;
grant execute on function private.nf_activity(text,jsonb),public.nf_activity(text,jsonb) to authenticated;
