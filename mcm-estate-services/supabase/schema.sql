-- MCM Estate Services client portal: run once in Supabase (SQL Editor → New query → Run).
-- A "client" is a family or household. Several people (owners, assistants, chiefs of staff)
-- can be members of one client and see the same records. Row level security limits every
-- member to their own client's rows. Chris and the team work in the Supabase dashboard
-- (Table Editor), which is not limited by these policies.

create extension if not exists pgcrypto;

create table if not exists public.clients (
  id   uuid primary key default gen_random_uuid(),
  name text not null                                   -- e.g. "The Whitmore Family"
);

-- Who may sign in for each client. Add a row here (with the person's auth user id) to give access.
create table if not exists public.client_members (
  user_id   uuid references auth.users on delete cascade,
  client_id uuid references public.clients on delete cascade,
  name      text not null,
  title     text,                                      -- Homeowner, Chief of staff, Assistant, House manager
  primary key (user_id, client_id)
);

create or replace function public.my_clients() returns setof uuid language sql stable security definer set search_path = public as
$$ select client_id from public.client_members where user_id = auth.uid() $$;

create table if not exists public.properties (
  id text primary key, client_id uuid not null references public.clients on delete cascade,
  name text not null, area text, status text            -- status e.g. "In residence", "Closed for the season"
);
create table if not exists public.schedule (
  id uuid primary key default gen_random_uuid(), client_id uuid not null references public.clients on delete cascade,
  prop text references public.properties, at timestamptz not null, title text not null, who text
);
create table if not exists public.open_items (
  id uuid primary key default gen_random_uuid(), client_id uuid not null references public.clients on delete cascade,
  prop text references public.properties, title text not null, status text, since timestamptz default now()
);
create table if not exists public.work_log (
  id uuid primary key default gen_random_uuid(), client_id uuid not null references public.clients on delete cascade,
  prop text references public.properties, at timestamptz not null default now(), title text not null, by text, notes text
);
create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(), client_id uuid not null references public.clients on delete cascade,
  prop text references public.properties, no text, at timestamptz not null default now(), "desc" text, amount numeric(12,2),
  status text not null default 'due' check (status in ('due','paid'))
);
create table if not exists public.vehicles (
  id uuid primary key default gen_random_uuid(), client_id uuid not null references public.clients on delete cascade,
  name text not null, detail text, next text,
  history jsonb not null default '[]'::jsonb             -- [["Detailed","2026-12-01"], ...]
);
create table if not exists public.preferences (
  client_id uuid primary key default (select public.my_clients() limit 1) references public.clients on delete cascade,
  prefs jsonb not null default '{}'::jsonb, updated_at timestamptz not null default now()
);
create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null default (select public.my_clients() limit 1) references public.clients on delete cascade,
  user_id uuid not null default auth.uid(),
  by text default (select name from public.client_members where user_id = auth.uid() limit 1),
  kind text not null check (kind in ('check','repair','vendor','guests','car','storm','errand','question')),
  prop text references public.properties, when_text text, date date, notes text, urgent boolean not null default false,
  status text not null default 'received' check (status in ('received','scheduled','in_progress','done')),
  note text,                                            -- the team's reply, shown to the client
  at timestamptz not null default now()
);

-- What the signed-in person sees about themselves.
create or replace view public.my_membership with (security_invoker = true) as
  select m.name, m.title, m.client_id, c.name as client_name
  from public.client_members m join public.clients c on c.id = m.client_id
  where m.user_id = auth.uid();

-- Row level security: members read their client's rows; they may add requests and edit preferences.
do $$ declare t text; begin
  foreach t in array array['properties','schedule','open_items','work_log','invoices','vehicles','preferences','requests'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "members read" on public.%I', t);
    execute format('create policy "members read" on public.%I for select using (client_id in (select public.my_clients()))', t);
  end loop;
end $$;
alter table public.clients enable row level security;
alter table public.client_members enable row level security;
drop policy if exists "members read" on public.clients;
create policy "members read" on public.clients for select using (id in (select public.my_clients()));
drop policy if exists "self read" on public.client_members;
create policy "self read" on public.client_members for select using (client_id in (select public.my_clients()));

drop policy if exists "members request" on public.requests;
create policy "members request" on public.requests for insert with check (client_id in (select public.my_clients()) and user_id = auth.uid());
drop policy if exists "members prefs insert" on public.preferences;
drop policy if exists "members prefs update" on public.preferences;
create policy "members prefs insert" on public.preferences for insert with check (client_id in (select public.my_clients()));
create policy "members prefs update" on public.preferences for update using (client_id in (select public.my_clients()));

-- Clients can only send requests with these fields; status and the team's note stay with the team.
revoke insert, update, delete on all tables in schema public from anon, authenticated;
grant select on all tables in schema public to authenticated;
grant insert (kind, prop, when_text, date, notes, urgent) on public.requests to authenticated;
grant insert (prefs) , update (prefs, updated_at) on public.preferences to authenticated;

-- To alert Chris and the team on every new request: Database → Webhooks → on INSERT into
-- public.requests → send to email/SMS (for example through Zapier, Make, or a Resend/Twilio function).
