-- Run this once in Supabase > SQL Editor (only if you use Supabase)
create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  date text not null,          -- YYYY-MM-DD
  time text not null default '',-- HH:MM (24h) or empty = all day
  minutes int not null default 0,
  track text not null default '',
  note text not null default '',
  created_at timestamptz not null default now()
);
alter table events add column if not exists note text not null default '';
create table if not exists progress (
  id text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
-- The app talks to Supabase from the server with the service key, so keep RLS on and add no public policies.
alter table events enable row level security;
alter table progress enable row level security;
