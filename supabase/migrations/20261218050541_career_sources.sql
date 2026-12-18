-- Each group keeps the same stable route, queue and progress identifiers.
-- The guide decks override only the answer keys for the new class prompts.
-- The G3 interpretation cards still use their original answers and intents.
-- A tab with the previous HTML can finish its current round using the old key.
create or replace function private.nf_grade_stop(c jsonb, a jsonb, course text)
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
    where f.card=card_id and ((a->>'edition'='class-1' and f.deck='guide:'||course) or f.deck=course or (course<>'g3' and f.deck='common')
      or f.deck=case when course='av' then 'route-av' else 'route' end)
    order by (f.deck='guide:'||course) desc limit 1;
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
revoke all on function private.nf_grade_stop(jsonb,jsonb,text) from public, anon, authenticated;
