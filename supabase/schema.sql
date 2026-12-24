-- CareerStack database schema (accounts chunk, Dec 13, 2026).
-- Run this once in the Supabase SQL editor for the project.
--
-- Security posture:
--   * Row Level Security is ENABLED on every table before any data
--     exists. A table without a policy denies all access by default.
--   * Students can only ever read and write their OWN rows.
--   * twofa_challenges has NO user policies at all. Only the
--     service-role key (server-side route handlers) can touch it.
--   * Passwords never appear here; Supabase Auth stores them hashed.

-- ------------------------------------------------------------------
-- profiles: one row per account, created by trigger on signup.
-- ------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '',
  school text not null default '',
  major text not null default '',
  grad_year text not null default '',
  phone text not null default '',
  twofa_enabled boolean not null default false,
  twofa_passed_at timestamptz,
  notification_prefs jsonb not null default
    '{"newProjects": true, "reminders": false, "weeklySummary": false}'::jsonb,
  public_portfolio boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Create the profile row automatically when an account is created.
-- The email is stored lowercased so one person cannot register the
-- same address twice with different casing (audit item #20).
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    lower(new.email),
    coalesce(new.raw_user_meta_data ->> 'full_name', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ------------------------------------------------------------------
-- progress: what a student has started or completed. Only STARTED
-- and COMPLETED items ever appear in the portfolio (founder rule).
-- ------------------------------------------------------------------
create table if not exists public.progress (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  item_type text not null check (item_type in ('project', 'certification')),
  item_slug text not null,
  status text not null check (status in ('started', 'completed')),
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  unique (user_id, item_slug)
);

alter table public.progress enable row level security;

create policy "own progress, all operations"
  on public.progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create index if not exists progress_user_idx
  on public.progress (user_id);

-- ------------------------------------------------------------------
-- twofa_challenges: email sign-in codes. Codes are stored ONLY as
-- SHA-256 hashes, expire in 10 minutes, are single-use, and lock
-- after 5 attempts. RLS is on with NO policies: the only access is
-- the service-role key inside server route handlers.
-- ------------------------------------------------------------------
create table if not exists public.twofa_challenges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  purpose text not null default 'login' check (purpose in ('login', 'enable')),
  code_hash text not null,
  expires_at timestamptz not null,
  attempts int not null default 0,
  consumed_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.twofa_challenges enable row level security;

create index if not exists twofa_challenges_user_idx
  on public.twofa_challenges (user_id, created_at desc);

-- ------------------------------------------------------------------
-- Table privileges (added Dec 23, 2026 after the activation test
-- battery caught this missing: RLS policies filter rows, but the
-- authenticated role still needs base table grants or every read
-- fails with "permission denied for table"). twofa_challenges is
-- deliberately NOT granted: service role only.
-- ------------------------------------------------------------------
grant select, insert, update, delete on public.profiles to authenticated;
grant select, insert, update, delete on public.progress to authenticated;

-- ------------------------------------------------------------------
-- Service role grants (added late Dec 23, 2026). The 2FA send route
-- failed for hours with Postgres 42501 ("permission denied for table
-- profiles", surfaced as no_profile) because service_role bypasses
-- RLS but still needs base table grants, and it had none. The Vercel
-- key was correct all along. twofa_challenges is granted ONLY to
-- service_role, which matches its no-user-policies design above.
-- ------------------------------------------------------------------
grant select, insert, update, delete on public.profiles to service_role;
grant select, insert, update, delete on public.progress to service_role;
grant select, insert, update, delete on public.twofa_challenges to service_role;
