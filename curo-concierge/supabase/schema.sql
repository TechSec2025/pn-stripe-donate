-- CŪRŌ client portal: run once in Supabase (SQL Editor → New query → Run).
-- Each client can read and change only their own rows (row level security).
-- The office sees and updates everything from the Supabase dashboard (Table Editor),
-- which uses the service role and is not limited by these policies.

create extension if not exists pgcrypto;

-- One row per client: what they told us, and what the AI has learned.
create table if not exists public.client_profiles (
  user_id    uuid primary key references auth.users on delete cascade,
  profile    jsonb not null default '{}'::jsonb,
  learned    jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.client_profiles enable row level security;
drop policy if exists "read own profile" on public.client_profiles;
drop policy if exists "insert own profile" on public.client_profiles;
drop policy if exists "update own profile" on public.client_profiles;
create policy "read own profile"   on public.client_profiles for select using (auth.uid() = user_id);
create policy "insert own profile" on public.client_profiles for insert with check (auth.uid() = user_id);
create policy "update own profile" on public.client_profiles for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Requests and bookings. Clients create requests and rate them afterwards;
-- only the office changes status (requested → in_progress → confirmed → completed).
create table if not exists public.client_requests (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users on delete cascade,
  kind       text not null check (kind in ('car','yacht','flight','hotel','dining','other')),
  details    jsonb not null default '{}'::jsonb,
  status     text not null default 'requested' check (status in ('requested','in_progress','confirmed','completed','cancelled')),
  office_note text,
  rating     text check (rating in ('loved','fine','not_again')),
  feedback   text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists client_requests_user_idx on public.client_requests (user_id, created_at desc);
alter table public.client_requests enable row level security;
drop policy if exists "read own requests" on public.client_requests;
drop policy if exists "create own requests" on public.client_requests;
drop policy if exists "rate own requests" on public.client_requests;
create policy "read own requests"   on public.client_requests for select using (auth.uid() = user_id);
create policy "create own requests" on public.client_requests for insert with check (auth.uid() = user_id);
create policy "rate own requests"   on public.client_requests for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Clients may only set these columns; status and office notes stay with the office.
revoke insert, update on public.client_requests from authenticated, anon;
grant insert (kind, details) on public.client_requests to authenticated;
grant update (rating, feedback) on public.client_requests to authenticated;
grant select on public.client_requests to authenticated;
grant select, insert, update on public.client_profiles to authenticated;

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists touch_profiles on public.client_profiles;
drop trigger if exists touch_requests on public.client_requests;
create trigger touch_profiles before update on public.client_profiles for each row execute function public.touch_updated_at();
create trigger touch_requests before update on public.client_requests for each row execute function public.touch_updated_at();
