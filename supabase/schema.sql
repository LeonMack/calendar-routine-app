-- Awoke: one row per person holding all of their training data.
create table if not exists public.awoke_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.awoke_state enable row level security;

-- Each person can only see and change their own row.
create policy "read own state" on public.awoke_state
  for select using (auth.uid() = user_id);
create policy "insert own state" on public.awoke_state
  for insert with check (auth.uid() = user_id);
create policy "update own state" on public.awoke_state
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
