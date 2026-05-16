-- LifeGraph Supabase schema
-- Run this in Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  username text unique,
  bio text,
  created_at timestamp with time zone default now()
);

create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  type text default 'general',
  description text,
  date date default current_date,
  visibility text default 'public' check (visibility in ('public', 'private')),
  proof_url text,
  proof_visibility text default 'public' check (proof_visibility in ('public', 'private')),
  created_at timestamp with time zone default now()
);

alter table public.profiles enable row level security;
alter table public.achievements enable row level security;

drop policy if exists "Users can read own profile" on public.profiles;
drop policy if exists "Users can insert own profile" on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;
drop policy if exists "Public profiles are readable" on public.profiles;

drop policy if exists "Users can read own achievements" on public.achievements;
drop policy if exists "Users can insert own achievements" on public.achievements;
drop policy if exists "Users can update own achievements" on public.achievements;
drop policy if exists "Users can delete own achievements" on public.achievements;
drop policy if exists "Public achievements are readable" on public.achievements;

create policy "Users can read own profile"
on public.profiles for select
to authenticated
using (auth.uid() = id);

create policy "Users can insert own profile"
on public.profiles for insert
to authenticated
with check (auth.uid() = id);

create policy "Users can update own profile"
on public.profiles for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "Public profiles are readable"
on public.profiles for select
to anon, authenticated
using (true);

create policy "Users can read own achievements"
on public.achievements for select
to authenticated
using (auth.uid() = user_id);

create policy "Users can insert own achievements"
on public.achievements for insert
to authenticated
with check (auth.uid() = user_id);

create policy "Users can update own achievements"
on public.achievements for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete own achievements"
on public.achievements for delete
to authenticated
using (auth.uid() = user_id);

create policy "Public achievements are readable"
on public.achievements for select
to anon, authenticated
using (visibility = 'public');

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, username)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    'user_' || substr(new.id::text, 1, 8)
  )
  on conflict (id) do nothing;

  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

insert into public.profiles (id, full_name, username)
select
  id,
  coalesce(raw_user_meta_data->>'full_name', ''),
  'user_' || substr(id::text, 1, 8)
from auth.users
on conflict (id) do nothing;
