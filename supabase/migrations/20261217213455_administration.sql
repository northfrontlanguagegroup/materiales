-- The role is assigned only by the project owner, outside the client API.
alter table private.nf_enrollments
  add column is_admin boolean not null default false,
  add column label text not null default '' check(char_length(label)<=80),
  add column version bigint not null default 0,
  add column enrolled_at timestamptz not null default now(),
  add column modified_at timestamptz not null default now();
create table private.nf_course_history(
  student uuid not null references auth.users(id) on delete cascade,
  group_code text not null, notebook jsonb not null, journey jsonb not null,
  saved_at timestamptz not null,
  primary key(student,group_code)
);
create table private.nf_admin_events(
  id bigint generated always as identity primary key,
  actor uuid not null, enrollment text not null,
  action text not null check(action in ('add','suspend','restore','move')),
  previous_group text, next_group text, changed_at timestamptz not null default now()
);
create index nf_admin_events_by_enrollment on private.nf_admin_events(enrollment,id desc);
alter table private.nf_course_history enable row level security;
alter table private.nf_admin_events enable row level security;
revoke all on private.nf_course_history,private.nf_admin_events from public,anon,authenticated;

-- Coordinate saves with moves and suspensions. The enrollment lock is always
-- taken first. Recheck the session after acquiring it, including after a wait.
alter function private.nf_student() rename to nf_verified_session;
create function private.nf_student() returns uuid language plpgsql volatile security invoker set search_path='' as $$
begin
  perform 1 from private.nf_enrollments where student=auth.uid() for share;
  return private.nf_verified_session();
end $$;
revoke all on function private.nf_student() from public,anon,authenticated;

create or replace function private.nf_classroom() returns jsonb language plpgsql stable
security definer set search_path='' as $$
declare
  uid uuid := private.nf_student();
  payload jsonb;
begin
  select c.materials || jsonb_build_object('isAdmin',e.is_admin) into payload
    from private.nf_classrooms c join private.nf_enrollments e on e.group_code=c.group_code
    where e.student=uid and e.active;
  if not found then raise exception 'NF_CATALOG'; end if;
  return payload;
end $$;

-- Progress supplied by the study client is informational, never an award.
-- Return bounded numbers and flags only. Notes, links, answers, drafts,
-- unpublished questions, and session identifiers do not leave the database.
create function private.nf_metric(v jsonb,cap integer) returns integer language sql immutable
security invoker set search_path='' as $$
  select case when jsonb_typeof(v)='number' and v::text ~ '^[0-9]{1,7}$'
    then case when v::text::integer<=cap then v::text::integer end end
$$;
create function private.nf_trip_summary(j jsonb) returns jsonb language sql immutable
security invoker set search_path='' as $$
  select case when jsonb_typeof(j)='object' then jsonb_build_object(
    'route',j->'route','done',j->'done','count',j->'count','errors',j->'errors') end
$$;
create function private.nf_lessons(d jsonb, catalog jsonb)
returns table(n integer, title text, studied boolean, favorite boolean, recent boolean, draft boolean,
              best integer, latest integer, attempts integer, review integer, visited boolean)
language sql stable security invoker set search_path='' as $$
  with lessons as (
    select item, split_part(item->>'u','/',6) as key
      from jsonb_array_elements(coalesce(catalog#>'{group,grabaciones}','[]'::jsonb)
        || coalesce(catalog#>'{group,grabacionesGrupo1}','[]'::jsonb)) as item
  )
  select (item->>'n')::integer, left(item->>'t',200),
    coalesce((d->'done') ? key,false), coalesce((d->'stars') ? key,false),
    coalesce(d->>'recent'=key,false),coalesce((d->'drafts') ? key,false),
    private.nf_metric(d#>array['results',key,'best'],100),
    private.nf_metric(d#>array['results',key,'last','points'],100),
    private.nf_metric(d#>array['results',key,'attempts'],3),
    case when jsonb_typeof(d#>array['repairs',key,'ids'])='array'
      then jsonb_array_length(d#>array['repairs',key,'ids']) else 0 end,
    coalesce((d->'positions') ? key,false)
  from lessons
$$;
create function private.nf_summary(p_email text default null)
returns setof jsonb language sql stable security invoker set search_path='' as $$
  select jsonb_build_object(
    'email',e.email,'name',coalesce(nullif(e.label,''),p.display_name,e.email),
    'alias',p.display_name,'active',e.active,'group',e.group_code,'version',e.version,
    'enrolledAt',e.enrolled_at,'registered',e.student is not null,'modifiedAt',e.modified_at,
    'lastSave',greatest(n.updated_at,c.updated_at),'xp',coalesce((c.data->>'xp')::integer,0),
    'trips',coalesce((c.data->>'trips')::integer,0),'studied',stats.studied,'total',stats.total,
    'exams',stats.exams,'average',stats.average,'drafts',stats.drafts)
  from private.nf_enrollments e
    left join public.student_profiles p on p.user_id=e.student
    left join private.nf_notebooks n on n.student=e.student
    left join private.nf_career c on c.student=e.student
    left join private.nf_classrooms g on g.group_code=e.group_code
    cross join lateral (select count(*) filter(where l.studied) studied, count(*) total,
      count(l.best) exams, round(avg(l.best),1) average, count(*) filter(where l.draft) drafts
      from private.nf_lessons(n.data,g.materials) l) stats
  where not e.is_admin and (p_email is null or e.email=p_email)
  order by e.modified_at desc, e.email
$$;

create function private.nf_course_report(course text,d jsonb,journey jsonb,saved timestamptz,is_current boolean)
returns jsonb language sql stable security invoker set search_path='' as $$
  select jsonb_build_object('id',course,'current',is_current,'lastSave',saved,
    'trip',private.nf_trip_summary(journey->'trip'),
    'lessons',coalesce((select jsonb_agg(to_jsonb(l) order by l.n desc)
      from private.nf_lessons(d,(select materials from private.nf_classrooms where group_code=course)) l),'[]'),
    'practice',jsonb_build_object(
      'route',private.nf_metric(d->'routeScore',6),
      'cabins',(select jsonb_object_agg(k,private.nf_metric(d#>array['cabinScores',k],4))
        from unnest(array['9','29','30','43','44','68']) k where d->'cabinScores' ? k),
      'dotDone',(select sum(private.nf_metric(d#>array['g3Trip','rounds',i::text,'done'],5)) from generate_series(0,2) i),
      'dotBest',(select jsonb_agg(private.nf_metric(d#>array['g3Trip','best',i::text],5) order by i) from generate_series(0,2) i),
      'advancedBest',private.nf_metric(d#>'{advanced,best12}',12),
      'advancedDone',private.nf_metric(d#>'{advanced,round,done}',12),
      'courseBest',private.nf_metric(d#>'{advanced,course,best12}',12),
      'courseDone',private.nf_metric(d#>'{advanced,course,round,done}',12),
      'words',(select jsonb_build_object('mastered',count(*) filter(where v='2'),'review',count(*) filter(where v='-1'))
          from jsonb_each_text(case when jsonb_typeof(d#>'{advanced,words}')='object'
            then d#>'{advanced,words}' else '{}' end) t(k,v))))
$$;

create function private.nf_detail(e private.nf_enrollments) returns jsonb language plpgsql stable
security invoker set search_path='' as $$
declare
  d jsonb; c jsonb; saved timestamptz; report jsonb;
begin
  select n.data,r.data,greatest(n.updated_at,r.updated_at) into d,c,saved
    from private.nf_notebooks n left join private.nf_career r on r.student=n.student
    where n.student=e.student;
  report:=jsonb_build_array(private.nf_course_report(e.group_code,d,c,saved,true)) ||
    coalesce((select jsonb_agg(private.nf_course_report(h.group_code,h.notebook,h.journey,h.saved_at,false)
       order by h.saved_at desc) from private.nf_course_history h
       where h.student=e.student and h.group_code<>e.group_code),'[]'::jsonb);
  return jsonb_build_object('student',(select s from private.nf_summary(e.email) s),'courses',report,
    'history',coalesce((select jsonb_agg(jsonb_build_object('action',a.action,'at',a.changed_at,
      'from',a.previous_group,'to',a.next_group) order by a.id desc)
      from private.nf_admin_events a where a.enrollment=e.email),'[]'),
    'career',case when c is null then null else jsonb_build_object(
      'xp',c->'xp','coins',c->'coins','trips',c->'trips','best',c->'best','streak',c->'streak',
      'weekly',case when c->>'week'=to_char(date_trunc('week',now() at time zone 'America/Matamoros'),'Dy Mon DD YYYY')
                  then c->'weekly' else '0'::jsonb end,
      'visits',c->'visits','ability',c->'ability','partsMastered',(select count(*) from jsonb_each_text(c->'partSkills') where value='3'),
      'purchases',(select coalesce(sum(jsonb_array_length(value)),0) from jsonb_each(c->'unlocked')),
      'deliveries',coalesce((select jsonb_agg(jsonb_build_object('route',split_part(activity_id,':',2)::integer,
        'attempts',attempts,'score',score,'at',completed_at) order by completed_at desc)
        from public.student_progress where user_id=e.student and activity_id ~ '^career:[0-9]+$'),'[]')) end);
end $$;

create function private.nf_move_course(uid uuid,origin text,destination text)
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
    data=data||coalesce(prior.journey,'{"trip":null,"skills":{}}'::jsonb), revision=revision+1
    where student=uid;
  update public.student_profiles set group_code=destination,updated_at=now() where user_id=uid;
end $$;

-- The only administrative entry point. No student-controlled metadata,
-- account creation calls, email sends, or role changes are accepted here.
create function private.nf_admin(p_action text,p_input jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  owner_id uuid := private.nf_student();
  address text := lower(btrim(p_input->>'email'));
  destination text := p_input->>'group';
  student_label text := btrim(p_input->>'name');
  e private.nf_enrollments;
  previous_code text;
  response jsonb;
begin
  if not exists(select 1 from private.nf_enrollments where student=owner_id and is_admin and active)
    then raise exception 'NF_FORBIDDEN'; end if;
  if jsonb_typeof(p_input) is distinct from 'object' or octet_length(p_input::text)>2048
    or (p_input-array['email','name','group','version'])<>'{}'::jsonb
    then raise exception 'NF_INPUT'; end if;
  if p_action='list' then
    return jsonb_build_object('groups',coalesce((select jsonb_agg(jsonb_build_object(
      'id',group_code,'name',materials#>>'{group,nombre}','level',materials#>>'{group,nivel}',
      'count',jsonb_array_length(materials#>'{group,grabaciones}')+coalesce(jsonb_array_length(materials#>'{group,grabacionesGrupo1}'),0))
      order by case when group_code='av' then 1 else 0 end,group_code)
      from private.nf_classrooms where group_code<>'individual'),'[]'),
      'students',coalesce((select jsonb_agg(s) from private.nf_summary(null) s),'[]'));
  end if;
  if address is null or length(address)>254 or length(split_part(address,'@',1))>64
    or address !~ '^[^@[:space:][:cntrl:]]+@[^@[:space:][:cntrl:]]+[.][^@[:space:][:cntrl:]]+$'
    then raise exception 'NF_EMAIL'; end if;
  if p_action in ('add','move') and
      (destination='individual' or not exists(select 1 from private.nf_classrooms where group_code=destination))
    then raise exception 'NF_GROUP'; end if;
  if p_action='add' then
    if student_label is null or length(student_label) not between 2 and 80 or student_label ~ '[[:cntrl:]]'
      then raise exception 'NF_NAME'; end if;
    insert into private.nf_enrollments(email,group_code,label) values(address,destination,student_label)
      on conflict(email) do nothing returning * into e;
    if not found then raise exception 'NF_DUPLICATE'; end if;
  else
    select * into e from private.nf_enrollments where email=address and not is_admin for update;
    if not found then
      if exists(select 1 from private.nf_enrollments where email=address and is_admin)
        then raise exception 'NF_PROTECTED'; end if;
      raise exception 'NF_NOT_FOUND';
    end if;
    if p_action='detail' then return private.nf_detail(e);end if;
    if p_input->'version' is distinct from to_jsonb(e.version) then raise exception 'NF_CONFLICT';end if;
    previous_code:=e.group_code;
    case p_action
      when 'move' then
        if destination=e.group_code then raise exception 'NF_GROUP';end if;
        perform private.nf_move_course(e.student,e.group_code,destination);
        e.group_code:=destination;
      when 'suspend' then
        if not e.active then raise exception 'NF_CONFLICT';end if;
        e.active:=false;
      when 'restore' then
        if e.active then raise exception 'NF_CONFLICT';end if;
        e.active:=true;
      else raise exception 'NF_INPUT';
    end case;
    if p_action in ('move','suspend') then
      update private.nf_sessions set closed=true where student=e.student and not closed;
    end if;
    update private.nf_enrollments set group_code=e.group_code,active=e.active,
      version=version+1,modified_at=now() where email=address;
  end if;
  insert into private.nf_admin_events(actor,enrollment,action,previous_group,next_group)
    values(owner_id,address,p_action,previous_code,e.group_code);
  select s into strict response from private.nf_summary(address) s;
  return response;
end $$;
create function public.nf_admin(p_action text,p_input jsonb) returns jsonb
language sql security invoker set search_path='' as $$
  select private.nf_admin(p_action,p_input)
$$;
revoke all on function private.nf_metric(jsonb,integer), private.nf_trip_summary(jsonb),
  private.nf_lessons(jsonb,jsonb), private.nf_summary(text),
  private.nf_course_report(text,jsonb,jsonb,timestamptz,boolean),
  private.nf_detail(private.nf_enrollments),private.nf_move_course(uuid,text,text)
  from public,anon,authenticated;
revoke all on function private.nf_admin(text,jsonb),public.nf_admin(text,jsonb) from public,anon;
grant execute on function private.nf_admin(text,jsonb),public.nf_admin(text,jsonb) to authenticated;
