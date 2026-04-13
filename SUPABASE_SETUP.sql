-- ============================================================
-- feedback360 — Supabase Setup
-- Run this in the Supabase SQL Editor (Project > SQL Editor)
-- ============================================================

-- 1. Create tables
-- ============================================================

create table if not exists cv_evaluations (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  c1 int2 not null,
  c2 int2 not null,
  c3 int2 not null,
  c4 int2 not null,
  c5 int2 not null,
  c6 int2 not null,
  r1 int2 not null,
  r2 int2 not null,
  r3 int2 not null,
  r4 int2 not null,
  r5 int2 not null,
  p1 int2 not null,
  p2 int2 not null,
  p3 int2 not null,
  p4 int2 not null,
  comment text
);

create table if not exists feedback_360 (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  q1 text not null,
  q2 text not null,
  q3 text not null,
  q4 text not null,
  q5 text
);

-- ============================================================
-- 2. Enable Row Level Security
-- ============================================================

alter table cv_evaluations enable row level security;
alter table feedback_360 enable row level security;

-- ============================================================
-- 3. RLS Policies
-- ============================================================

-- Allow public (anonymous) INSERT — so anyone can submit
create policy "Allow public insert on cv_evaluations"
  on cv_evaluations
  for insert
  to anon
  with check (true);

create policy "Allow public insert on feedback_360"
  on feedback_360
  for insert
  to anon
  with check (true);

-- Deny SELECT for anonymous users (they cannot read data)
-- The service role key bypasses RLS entirely, so our admin API routes
-- (which use the service role key) can still SELECT all rows.
-- No explicit SELECT policy for anon = SELECT is denied by default.

-- If you want to be explicit:
-- (These are not strictly necessary since RLS denies by default,
-- but they make the intent clear)
create policy "Deny anon select on cv_evaluations"
  on cv_evaluations
  for select
  to anon
  using (false);

create policy "Deny anon select on feedback_360"
  on feedback_360
  for select
  to anon
  using (false);
