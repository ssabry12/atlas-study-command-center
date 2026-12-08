-- Run this in Supabase > SQL Editor.
-- Supports both browser Auth + RLS (for GitHub Pages / multi-device sync)
-- and the legacy server-side tables.

create table if not exists task_progress (
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  task_key text not null,
  status smallint not null check (status in (0, 1, 2)),
  updated_at timestamptz not null default now(),
  primary key (user_id, task_key)
);

create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade default auth.uid(),
  title text not null,
  date text not null,           -- YYYY-MM-DD
  time text not null default '', -- HH:MM (24h) or empty = all day
  minutes int not null default 0,
  track text not null default '',
  note text not null default '',
  created_at timestamptz not null default now()
);
alter table events add column if not exists note text not null default '';
alter table events add column if not exists user_id uuid references auth.users(id) on delete cascade default auth.uid();
create index if not exists events_user_date_idx on events (user_id, date, time);

-- Legacy single-blob progress table (optional, for server-side SERVICE_KEY mode)
create table if not exists progress (
  id text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table task_progress enable row level security;
alter table events enable row level security;
alter table progress enable row level security;

drop policy if exists "Users manage own task_progress" on task_progress;
create policy "Users manage own task_progress" on task_progress
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users manage own events" on events;
create policy "Users manage own events" on events
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Enable Realtime updates across devices (safe if already added)
do $$
begin
  alter publication supabase_realtime add table task_progress;
exception when duplicate_object or undefined_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table events;
exception when duplicate_object or undefined_object then null;
end $$;
