-- CareerStack migration: per-step certification progress
-- (cert experience build, Dec 23, 2026).
--
-- The existing progress table tracks whole items (a project or a
-- certification: started / completed) and drives the portfolio. It
-- cannot express the inside of a certification: which videos are
-- done, which quizzes are passed, how many attempts a student took.
-- Two tables close that gap, following schema.sql conventions:
-- RLS enabled before data exists, students only ever touch their
-- OWN rows, base table grants included (the Dec 23 lesson).
--
-- cert_steps: one row per (student, certification, step). A video
-- step is 'completed' when the student marks it done. A quiz or
-- final step gets a row on its first graded attempt: 'passed' once
-- the student passes, 'completed' while attempts exist but no pass
-- yet (the pathway logic only treats 'passed' as done for
-- assessments). best_score keeps the student's best percentage;
-- attempts counts graded attempts. Passing is sticky: once
-- 'passed', later attempts never un-pass the step.
--
-- assessment_attempts: append-only log of every graded attempt,
-- answers included, so a student (and only the student) can review
-- what they submitted. Students can read and insert their own
-- attempts; update and delete are not granted, so history cannot
-- be rewritten from the client.

create table if not exists public.cert_steps (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  cert_slug text not null,
  step_key text not null,
  status text not null check (status in ('completed', 'passed')),
  best_score int,
  attempts int not null default 0,
  completed_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, cert_slug, step_key)
);

alter table public.cert_steps enable row level security;

create policy "own cert steps, all operations"
  on public.cert_steps for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create index if not exists cert_steps_user_idx
  on public.cert_steps (user_id, cert_slug);

create table if not exists public.assessment_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  cert_slug text not null,
  assessment_key text not null,
  score int not null,
  total int not null,
  passed boolean not null,
  answers jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.assessment_attempts enable row level security;

create policy "read own attempts"
  on public.assessment_attempts for select
  using (auth.uid() = user_id);

create policy "insert own attempts"
  on public.assessment_attempts for insert
  with check (auth.uid() = user_id);

create index if not exists assessment_attempts_user_idx
  on public.assessment_attempts (user_id, cert_slug, assessment_key, created_at desc);

grant select, insert, update, delete on public.cert_steps to authenticated;
grant select, insert on public.assessment_attempts to authenticated;
grant select, insert, update, delete on public.cert_steps to service_role;
grant select, insert, update, delete on public.assessment_attempts to service_role;
