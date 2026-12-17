-- NorthFront: initial cloud account schema. Apply only in a dedicated Supabase project.
-- Supabase Auth owns passwords and sessions; never store passwords here.
create table if not exists public.student_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  group_code text,
  badge smallint not null default 0 check(badge between 0 and 5),
  profile_revision bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.student_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  activity_id text not null,
  completed_at timestamptz,
  attempts integer not null default 0 check (attempts >= 0),
  score numeric check (score between 0 and 100),
  updated_at timestamptz not null default now(),
  primary key (user_id, activity_id)
);
create table if not exists public.reward_ledger (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  event_key text not null,
  xp_delta integer not null check (xp_delta >= 0),
  coin_delta integer not null check (coin_delta >= 0),
  awarded_at timestamptz not null default now(),
  unique (user_id, event_key)
);
-- The unique (user_id, event_key) index already covers the user_id prefix.
alter table public.student_profiles enable row level security;
alter table public.student_progress enable row level security;
alter table public.reward_ledger enable row level security;
create policy "Read own profile" on public.student_profiles for select to authenticated using ((select auth.uid()) = user_id);
create policy "Read own progress" on public.student_progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "Read own rewards" on public.reward_ledger for select to authenticated using ((select auth.uid()) = user_id);
-- Intentionally NO client INSERT/UPDATE/DELETE policies.
-- Enrollment, progress verification and reward grants require a trusted backend.
-- Never expose service_role credentials in GitHub Pages or browser JavaScript.

revoke all on public.student_profiles,public.student_progress,public.reward_ledger from public,anon,authenticated;
