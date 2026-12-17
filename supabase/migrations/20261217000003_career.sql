-- Server-owned state for the career pilot. Mirror the stable indexes from
-- cities.js, game.js, parts.js and workshop.js. Add a migration when the
-- curriculum, answer keys, fares or prices change.
create table private.nf_career (
  student uuid primary key references auth.users(id) on delete cascade,
  course text not null,
  revision bigint not null default 0,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
create table private.nf_routes (
  route integer primary key,
  required_trips integer not null,
  fare integer not null
);
insert into private.nf_routes values
  (0, 0, 40),
  (1, 0, 45),
  (2, 1, 50),
  (3, 2, 55),
  (4, 4, 60),
  (5, 6, 70),
  (6, 0, 40),
  (7, 1, 50),
  (8, 3, 55),
  (9, 5, 65),
  (10, 7, 75),
  (11, 8, 80);

create table private.nf_cards (
  deck text not null,
  card text not null,
  answer text not null,
  intent text,
  primary key (deck, card)
);
insert into private.nf_cards values
  ('route', 'radio0', 'Gate 3, Dock 14.', null),
  ('route-av', 'radio0', 'I’ll use Gate 3 and keep the 10 a.m. slot at Dock 14.', null),
  ('route', 'dock0', 'I’m delivering auto parts.', null),
  ('route-av', 'dock0', 'I’m here to deliver auto parts. Could you check the entry?', null),
  ('route', 'radio1', 'I’ll check in at 9:15 a.m.', null),
  ('route-av', 'radio1', 'Check-in opens at 11:15 a.m. for an 11:30 a.m. slot.', null),
  ('route', 'dock1', 'I have refrigeration equipment.', null),
  ('route-av', 'dock1', 'It’s refrigeration equipment, not refrigerated goods.', null),
  ('route', 'radio2', 'Dock sixteen.', null),
  ('route-av', 'radio2', 'Dock sixteen, reference six oh one.', null),
  ('route', 'dock2', 'I have eight boxes.', null),
  ('route-av', 'dock2', 'We’re one box short by that count. Could we count again?', null),
  ('route', 'radio3', 'First the north gate, then Dock 8.', null),
  ('route-av', 'radio3', 'I’ll check in at the north gate before reporting to Dock 8.', null),
  ('route', 'dock3', 'Yes, here’s a copy of the packing list.', null),
  ('route-av', 'dock3', 'I’ll leave you a copy and keep the original with me.', null),
  ('route', 'radio4', 'My new ETA is 2:30 p.m.', null),
  ('route-av', 'radio4', 'My ETA is 2:55. Could you hold the dock for ten more minutes?', null),
  ('route', 'dock4', 'S-O-L-A-R.', null),
  ('route-av', 'dock4', 'Thirteen. That’s one three.', null),
  ('route', 'radio5', 'My appointment number is LA-120.', null),
  ('route-av', 'radio5', 'I’ll quote LA-120 at the gate and keep LA-210 as the load ID.', null),
  ('route', 'dock5', 'I have the copy. Could you sign it, please?', null),
  ('route-av', 'dock5', 'I got the file, but it’s unsigned. Could you send a signed copy?', null),
  ('route', 'radio6', 'I’m taking footwear to Dock 4.', null),
  ('route-av', 'radio6', 'I’ll check in at Gate A for the footwear delivery at Dock 4.', null),
  ('route', 'dock6', 'I picked it up in Laredo.', null),
  ('route-av', 'dock6', 'I believe they’re reversed. I loaded in Laredo for delivery in San Antonio.', null),
  ('route', 'radio7', 'I’ll email the paperwork first and call when I arrive.', null),
  ('route-av', 'radio7', 'I’ll call on arrival unless they confirm receipt first.', null),
  ('route', 'dock7', 'Dock eleven. One one.', null),
  ('route-av', 'dock7', 'I have wiring harnesses. Could you double-check the dock for me?', null),
  ('route', 'radio8', 'I’m delivering in Kansas City, Missouri.', null),
  ('route-av', 'radio8', 'The invoice goes to Kansas and the shipment goes to Missouri.', null),
  ('route', 'dock8', 'Six cases are left.', null),
  ('route-av', 'dock8', 'All 24 are unloaded. Six still need to be scanned.', null),
  ('route', 'radio9', 'I’ll check in at 2:15 p.m.', null),
  ('route-av', 'radio9', 'I’ll call at 1:30 p.m. for a 2 p.m. appointment.', null),
  ('route', 'dock9', 'Could you tell me how long the wait will be?', null),
  ('route-av', 'dock9', 'They may be able to unload me in about an hour. It’s tentative.', null),
  ('route', 'radio10', 'I’ll wait in Lot C until I get the text.', null),
  ('route-av', 'radio10', 'I’ll stay in Lot C until Gate 6 sends a new release.', null),
  ('route', 'dock10', 'I’m delivering desks and chairs.', null),
  ('route-av', 'dock10', 'Two chair cartons are dented. I haven’t inspected the chairs yet.', null),
  ('route', 'radio11', 'Guitars at Dock 20, then drums at Dock 22.', null),
  ('route-av', 'radio11', 'Guitars at Dock 20 today, drums at Dock 22 on Friday.', null),
  ('route', 'dock11', 'J. Lee signed for them at a quarter past four.', null),
  ('route-av', 'dock11', 'Only the guitars have been signed for. The drums are still pending.', null),
  ('g2', 'r0', 'My nationality is Mexican.', null),
  ('g2', 'r1', 'I am a driver.', null),
  ('g2', 'r2', 'No, I am not driving right now.', null),
  ('g2', 'r3', 'No, I don''t need glasses.', null),
  ('g2', 'r4', 'No, I haven''t.', null),
  ('g2', 'r5', 'I have four hours left.', null),
  ('g4', 'r0', 'I am from Mexico.', null),
  ('g4', 'r1', 'I am coming from Laredo.', null),
  ('g4', 'r2', 'I am going to Dallas.', null),
  ('g4', 'r3', 'No, I don''t have the seal.', null),
  ('g4', 'r4', 'No, I cannot sleep.', null),
  ('g4', 'r5', 'I have driven four hours today.', null),
  ('av', 'r0', 'Yes, I have medical insurance.', null),
  ('av', 'r1', 'Bless you!', null),
  ('av', 'r2', 'The plural of tooth is teeth.', null),
  ('av', 'r3', 'Between my elbow and my hand.', null),
  ('av', 'r4', 'The premium.', null),
  ('av', 'r5', 'It is in my wallet.', null),
  ('individual', 'r0', 'The weight of the load is 15 tons.', null),
  ('individual', 'r1', 'I have been a driver for four years.', null),
  ('individual', 'r2', 'I weighed it two hours ago.', null),
  ('individual', 'r3', 'I loaded in Laredo.', null),
  ('individual', 'r4', 'I have been waiting for an hour.', null),
  ('individual', 'r5', 'I started four years ago.', null),
  ('common', 'cdl', 'Here are both documents.', null),
  ('common', 'origin', 'I am coming from Laredo.', null),
  ('common', 'dock', 'I loaded in Laredo.', null),
  ('common', 'seal', 'No, I don''t have the seal.', null),
  ('av', 'r6', 'The weight of the load is 78,000 pounds.', null),
  ('av', 'r7', 'My trailer is 53 feet long.', null),
  ('av', 'r8', 'I have been driving for four hours.', null),
  ('av', 'r9', 'It is five miles away.', null),
  ('av', 'r10', 'I have been a driver for four years.', null),
  ('av', 'r11', 'I weighed it two hours ago.', null),
  ('av', 'r12', 'I have been waiting for an hour.', null),
  ('av', 'r13', 'I started four years ago.', null),
  ('g4', 'm0', 'How much water?', null),
  ('g4', 'm1', 'How many bottles of water?', null),
  ('g4', 'm2', 'How much time?', null),
  ('g4', 'm3', 'How many minutes?', null),
  ('g4', 'm4', 'I don’t have the seal.', null),
  ('g4', 'm5', 'I don’t sleep eight hours.', null),
  ('g4', 'm6', 'Trailers shouldn’t stay in this area.', null),
  ('g4', 'm7', 'I may not leave the area.', null),
  ('g3', 'dot0', 'I have five hours left.', 'Horas disponibles'),
  ('g3', 'dot1', 'It is ten miles away.', 'Distancia a la más cercana'),
  ('g3', 'dot2', 'I have been driving for four hours.', 'Tiempo que llevas manejando'),
  ('g3', 'dot3', 'The one on the right is closer than the one on the left.', 'Comparar las dos estaciones'),
  ('g3', 'dot4', 'Could you speak more slowly, please?', 'Pedir que hable más despacio'),
  ('g3', 'dot5', 'It is a right turn sign.', 'Nombrar la señal'),
  ('g3', 'dot6', 'This sign means that passing is not permitted.', 'Explicar la prohibición'),
  ('g3', 'dot7', 'It is a warning sign.', 'Identificar la categoría'),
  ('g3', 'dot8', 'I would not enter this road.', 'Explicar qué harías'),
  ('g3', 'dot9', 'This sign means that there is a stop sign ahead.', 'Explicar qué hay más adelante'),
  ('g3', 'dot10', 'My trailer is 53 feet long, and my load weighs 78,000 pounds.', 'Primero largo y luego peso'),
  ('g3', 'dot11', 'I will pull into the inspection bay.', 'Entrar al área de inspección'),
  ('g3', 'dot12', 'I will get it replaced right away.', 'Explicar qué harás por la lodera faltante'),
  ('g3', 'dot13', 'My appointment is in seven hours.', 'Tiempo para la cita'),
  ('g3', 'dot14', 'I will get them fixed right away.', 'Explicar qué harás por los frenos');

create table private.nf_vocabulary (
  en text primary key,
  es text unique not null
);
insert into private.nf_vocabulary values
  ('Exhaust stack', 'tubo de escape'),
  ('Marker light', 'luz de posición'),
  ('Side mirror', 'espejo lateral'),
  ('Windshield', 'parabrisas'),
  ('Windshield wiper', 'limpiaparabrisas'),
  ('Hood', 'cofre'),
  ('Air cleaner', 'filtro de aire'),
  ('Grille', 'parrilla'),
  ('Headlight', 'faro delantero'),
  ('Fog light', 'faro de niebla'),
  ('License plate', 'placa de circulación'),
  ('Front bumper', 'defensa delantera'),
  ('Identification lights', 'luces de identificación'),
  ('Rear door', 'puerta trasera'),
  ('Door hinge', 'bisagra de la puerta'),
  ('Locking bar', 'barra de cierre'),
  ('Door handle', 'manija de la puerta'),
  ('Reflective tape', 'cinta reflejante'),
  ('Tail light', 'luz trasera'),
  ('Mud flap', 'lodera'),
  ('Rear underride guard', 'defensa trasera antiempotramiento'),
  ('Driver’s side window', 'ventanilla del conductor'),
  ('Driver’s door', 'puerta del conductor'),
  ('Sleeper window', 'ventana del camarote'),
  ('Cab step', 'escalón de la cabina'),
  ('Fifth wheel', 'quinta rueda'),
  ('Steer tire', 'llanta direccional'),
  ('Wheel rim', 'rin'),
  ('Fuel tank', 'tanque de combustible');

create table private.nf_prices (
  category text primary key,
  prices jsonb not null
);
insert into private.nf_prices values
  ('Modelo', '[0,95,135,65,110,145,80,160]'),
  ('Pintura', '[0,45,65,70,75,85,0,20,25,20,40,45,30,35,25,30,15,35]'),
  ('Diseño', '[0,0,35,60,40]'),
  ('Acento', '[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]'),
  ('Rines', '[0,30,40,35,20]'),
  ('Accesorios', '[0,60,95,135]'),
  ('Escapes', '[0,50,30]'),
  ('Adorno', '[0,45,15,0]'),
  ('Luces', '[0,25,35,35]'),
  ('Caja', '[0,75,95,85]'),
  ('Remolque', '[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]'),
  ('Vinil', '[0,0,25,40]'),
  ('Rotulación', '[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]');

revoke all on private.nf_career, private.nf_cards, private.nf_routes,
  private.nf_vocabulary, private.nf_prices from public, anon, authenticated;
alter table private.nf_career enable row level security;

-- Start from a fresh, server-validated queue. Discard client counters and
-- flags such as retry, answers, streaks and balances. The dispatcher is
-- always the third stop, and never earns more than one bonus.
create function private.nf_start_trip(c jsonb, a jsonb, course text)
returns jsonb language plpgsql set search_path = '' as $$
declare
  r integer := (a->>'route')::integer;
  need integer;
  n integer;
  q jsonb := '[]';
  entry jsonb;
  card_id text;
  seen text[] := '{}';
  dispatch text;
begin
  select required_trips into need from private.nf_routes where route = r;
  if need is null or need > (c->>'trips')::integer or c->>'trip' is not null then
    raise exception 'route_unavailable';
  end if;
  n := 5 + (need >= 1)::integer + (need >= 4)::integer;
  if jsonb_array_length(a->'queue') is distinct from n then raise exception 'bad_queue'; end if;
  for i in 0..n-1 loop
    entry := a->'queue'->i;
    card_id := entry->>'id';
    if card_id is null or card_id = any(seen)
       or (i=0 and card_id <> 'radio'||r)
       or (i=n-1 and card_id <> 'dock'||r)
       or (i between 1 and n-2 and not exists (
         select 1 from private.nf_cards f where f.card=card_id
           and (f.deck=course or (course<>'g3' and f.deck='common'))
       )) then raise exception 'bad_card'; end if;
    if course='g3' then
      if (i=1 and card_id not in ('dot0','dot1','dot2','dot3','dot10','dot13'))
         or (i=2 and card_id not in ('dot5','dot6','dot7','dot8','dot9'))
         then raise exception 'bad_sequence'; end if;
    elsif (i=n-2 and card_id not in ('dock','seal'))
       or (i between 1 and n-3 and card_id in ('dock','seal')) then
      raise exception 'bad_sequence';
    end if;
    seen := array_append(seen, card_id);
    dispatch := case when i=2 then case when entry->>'dispatch'='radio' then 'radio' else 'priority' end end;
    q := q || jsonb_strip_nulls(jsonb_build_object('id',card_id,
      'where',left(entry->>'where',100),'dispatch',dispatch));
  end loop;
  return c || jsonb_build_object('trip',jsonb_build_object(
    'route',r,'queue',q,'count',n,'done',0,'errors',0));
end;
$$;

-- Each answer advances only the current card. Do not store typed responses.
create function private.nf_grade_stop(c jsonb, a jsonb, course text)
returns jsonb language plpgsql set search_path = '' as $$
declare
  t jsonb := c->'trip';
  entry jsonb := t->'queue'->0;
  card_id text := entry->>'id';
  area integer := case when card_id ~ '^radio[0-9]+$' then 0 when card_id ~ '^dock[0-9]+$' then 1 else 2 end;
  expected text;
  purpose text;
  response text := a->>'answer';
  skill integer := coalesce((c->'skills'->>card_id)::integer,0);
  first_try boolean := not (entry ? 'retry');
  ability jsonb := c->'ability'->area;
  ok boolean;
  punctuation constant text := '[.,?!’''[:space:]]';
begin
  if card_id is null or card_id is distinct from a->>'id' or
     jsonb_typeof(a->'answer') is distinct from 'string' then raise exception 'unexpected_answer'; end if;
  select f.answer, f.intent into strict expected,purpose from private.nf_cards f
    where f.card=card_id and (f.deck=course or (course<>'g3' and f.deck='common')
      or f.deck=case when course='av' then 'route-av' else 'route' end);
  if area=2 and a->'typed'='true'::jsonb then
    ok := regexp_replace(lower(response),punctuation,'','g') = regexp_replace(lower(expected),punctuation,'','g');
  else
    ok := response=expected;
  end if;
  ok := ok and (purpose is null or purpose is not distinct from a->>'intent');
  t := jsonb_set(t,'{queue}',(t->'queue')-0);
  if first_try then
    ability := jsonb_build_object('tries',(ability->>'tries')::integer+1,'hits',(ability->>'hits')::integer+ok::integer);
    c := jsonb_set(c,array['ability',area::text],ability);
    if ok then
      skill := greatest(1,skill+1);
      if entry ? 'dispatch' then t := t || '{"extra":true}'; end if;
    else
      t := jsonb_set(t,'{errors}',to_jsonb((t->>'errors')::integer + 1));
    end if;
  end if;
  if not ok then skill := greatest(-4,least(-1,skill-1)); end if;
  if ok or course='av' then
    t := jsonb_set(t,'{done}',to_jsonb((t->>'done')::integer+1));
  else
    t := jsonb_set(t,'{queue}',(t->'queue') || (entry || '{"retry":true}'));
  end if;
  return jsonb_set(jsonb_set(c,array['skills',card_id],to_jsonb(skill)),'{trip}',t);
end;
$$;

-- The workshop never accepts a price, balance, paid status or completed
-- exam from the browser. Existing purchases can be equipped again for free.
create function private.nf_checkout(c jsonb, a jsonb, student_id uuid)
returns jsonb language plpgsql set search_path = '' as $$
declare
  k text;
  idx integer;
  price integer;
  total integer := 0;
  max_price integer := 0;
  mastered integer;
  exams integer;
  owned jsonb;
  company text := coalesce(a->>'company', c->>'company');
  unit text := coalesce(a->>'unit', c->>'unit');
begin
  if jsonb_typeof(a->'parts') is distinct from 'object' or
     length(company)>32 or length(unit)>9 or (company||unit) ~ '[[:cntrl:]]' then raise exception 'bad_cart'; end if;
  for k in select jsonb_object_keys(a->'parts') loop
    if jsonb_typeof(a->'parts'->k)<>'number' or a->'parts'->>k !~ '^[0-9]{1,2}$' then
      raise exception 'bad_item';
    end if;
    idx := (a->'parts'->>k)::integer;
    select (prices->>idx)::integer into price from private.nf_prices where category=k;
    if price is null then raise exception 'bad_item'; end if;
    owned := coalesce(c->'unlocked'->k,'[]');
    if price>0 and not (owned @> jsonb_build_array(idx)) then
      total := total+price;
      max_price := greatest(max_price,price);
      c := jsonb_set(c,array['unlocked',k],owned || to_jsonb(idx));
    end if;
    c := jsonb_set(c,array['parts',k],to_jsonb(idx));
  end loop;
  if total>(c->>'coins')::integer then raise exception 'insufficient_coins'; end if;
  if total>0 then
    select count(*) into mastered from jsonb_each_text(c->'partSkills') where value='3';
    select count(*) into exams from public.student_progress p
      where p.user_id=student_id and p.activity_id like 'exam:%' and p.completed_at is not null;
    if exams < (case when max_price>=100 then 2 else 1 end)
      and mastered < (case when max_price>=100 then 4 when max_price>=40 then 2 else 1 end)
      then raise exception 'practice_required'; end if;
  end if;
  return c || jsonb_build_object('coins',(c->>'coins')::integer-total,'company',company,'unit',unit);
end;
$$;
revoke all on function private.nf_checkout(jsonb,jsonb,uuid),
  private.nf_start_trip(jsonb,jsonb,text), private.nf_grade_stop(jsonb,jsonb,text)
  from public, anon, authenticated;

-- A revision is scoped to the authenticated student. A retry of an already
-- committed change returns a conflict instead of paying or charging twice.
-- Re-read on PT409; never replace a newer save with a device snapshot.
create function public.career_step(p_revision bigint, p_action jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := public.nf_student();
  course_code text;
  op text := p_action->>'type';
  snapshot private.nf_career%rowtype;
  c jsonb;
  t jsonb;
  r integer;
  stops integer;
  mistakes integer;
  streak integer;
  base_fee integer;
  points integer := 0;
  payment integer := 0;
  weekly integer;
  event_id text;
  part_name text;
  flag integer;
  was integer;
  monday date := date_trunc('week', now() at time zone 'America/Matamoros')::date;
  week_label text := to_char(monday,'Dy Mon DD YYYY');
begin
  if actor is null then raise exception 'account_required' using errcode='42501'; end if;
  if op is null or octet_length(p_action::text)>8192 then raise exception 'bad_action'; end if;
  select group_code into strict course_code from public.student_profiles where user_id=actor;
  if nullif(course_code,'') is null then raise exception 'group_required'; end if;
  if course_code not in ('g2','g3','g4','av') then course_code := 'individual'; end if;

  insert into private.nf_career(student,course,data) values (actor,course_code,
    '{"xp":0,"coins":0,"trips":0,"streak":0,"best":0,"weekly":0,"record":0,
      "skills":{},"paidCities":[],"visits":[0,0,0,0,0,0,0,0,0,0,0,0],"trip":null,
      "ability":[{"tries":0,"hits":0},{"tries":0,"hits":0},{"tries":0,"hits":0}],
      "company":"NorthFront","unit":"NF-01","unlocked":{},"parts":{},"partSkills":{},
      "arcade":[0,0,0,0]}'::jsonb || jsonb_build_object('week',week_label))
    on conflict (student) do nothing;
  select * into strict snapshot from private.nf_career where student=actor for update;
  c := snapshot.data;
  if snapshot.course<>course_code then
    -- Do not grade a saved class card using a different group's answer key.
    c := c || '{"trip":null,"skills":{}}';
    snapshot.revision := snapshot.revision+1;
  end if;
  if c->>'week' is distinct from week_label then
    c := c || jsonb_build_object('week',week_label, 'weekly',0, 'paidCities','[]'::jsonb,
        'record',greatest((c->>'record')::integer,(c->>'weekly')::integer));
  end if;
  if op<>'read' and p_revision is distinct from snapshot.revision then
    raise exception 'stale_revision' using errcode='PT409';
  end if;

  case op
    when 'read' then null;
    when 'start' then c := private.nf_start_trip(c,p_action,course_code);
    when 'answer' then c := private.nf_grade_stop(c,p_action,course_code);
    when 'deliver' then
      t := c->'trip';
      stops := (t->>'count')::integer;
      if stops is null or (t->>'done')::integer<>stops or t->'queue'<>'[]'::jsonb then
        raise exception 'trip_incomplete';
      end if;
      r := (t->>'route')::integer;
      mistakes := (t->>'errors')::integer;
      if not (c->'paidCities' @> jsonb_build_array(r)) then
        streak := case when mistakes=0 then (c->>'streak')::integer+1 else 0 end;
        c := jsonb_set(c,'{streak}',to_jsonb(streak));
        if (stops-mistakes)*2 >= stops then
          select fare into strict base_fee from private.nf_routes where route=r;
          points := stops*10 - mistakes*5;
          payment := base_fee - mistakes*5 + least(3,streak)*5 + case when t ? 'extra' then 5 else 0 end;
          event_id := 'route:'||to_char(monday,'YYYY-MM-DD')||':'||r;
          c := c || jsonb_build_object('best',greatest((c->>'best')::integer,streak),
            'trips',(c->>'trips')::integer+1, 'paidCities',(c->'paidCities') || to_jsonb(r));
          c := jsonb_set(c,array['visits',r::text],to_jsonb((c->'visits'->>r)::integer+1));
        end if;
      end if;
      insert into public.student_progress(user_id,activity_id,completed_at,attempts,score)
        values (actor,'career:'||r,now(),1,round(100.0*(stops-mistakes)/stops,2))
        on conflict (user_id,activity_id) do update set completed_at=now(),
          attempts=public.student_progress.attempts+1,score=greatest(public.student_progress.score,excluded.score),
          updated_at=now();
      c := c || '{"trip":null}';
    when 'part' then
      flag := (p_action->>'bit')::integer;
      select en into part_name from private.nf_vocabulary
        where (flag=1 and es=p_action->>'prompt' and en=p_action->>'answer')
           or (flag=2 and en=p_action->>'prompt' and es=p_action->>'answer');
      if part_name is null then raise exception 'invalid_part_answer'; end if;
      was := coalesce((c->'partSkills'->>part_name)::integer,0);
      c := jsonb_set(c,array['partSkills',part_name],to_jsonb(was | flag));
      if was<>3 and (was | flag)=3 then
        points := 5;
        payment := 5;
        event_id := 'part:'||part_name;
      end if;
    when 'shop' then c := private.nf_checkout(c,p_action,actor);
    else raise exception 'bad_action';
  end case;

  if points>0 then
    weekly := (c->>'weekly')::integer;
    if weekly<100 and weekly+points>=100 then payment := payment+25; end if;
    -- Uniqueness of (user_id, event_key) also protects against duplicates
    -- if a future change to state handling omits a replay check.
    insert into public.reward_ledger(user_id,event_key,xp_delta,coin_delta)
      values(actor,event_id,points,payment);
    c := c || jsonb_build_object('xp',(c->>'xp')::integer+points,
      'coins',(c->>'coins')::integer+payment, 'weekly',weekly+points);
  end if;
  if op<>'read' then snapshot.revision := snapshot.revision+1; end if;
  if op<>'read' or c<>snapshot.data or snapshot.course<>course_code then
    update private.nf_career set data=c, course=course_code, revision=snapshot.revision,
      updated_at=now() where student=actor;
  end if;
  return jsonb_build_object('revision',snapshot.revision,'career',c);
end;
$$;
revoke all on function public.career_step(bigint,jsonb) from public, anon;
grant execute on function public.career_step(bigint,jsonb) to authenticated;
