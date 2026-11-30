create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'Member',
  birthdate date,
  age integer not null default 30 check (age >= 18 and age <= 100),
  gender text not null default 'self-describe',
  orientation text not null default 'queer',
  pronouns text not null default '',
  bio text not null default '',
  intent text not null default 'long-term',
  background text,
  open_to_interracial boolean not null default true,
  verified boolean not null default false,
  distance_km integer not null default 0,
  prompts jsonb not null default '[]'::jsonb,
  photos text[] not null default '{}',
  interests text[] not null default '{}',
  answers jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  last_active timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.preferences (
  user_id uuid primary key references auth.users (id) on delete cascade,
  age_min integer not null default 24,
  age_max integer not null default 40,
  distance_km integer not null default 50,
  intent text not null default 'any',
  verified_only boolean not null default false,
  open_to_interracial_only boolean not null default false,
  backgrounds text[] not null default '{}',
  updated_at timestamptz not null default now()
);

create table if not exists public.likes (
  id uuid primary key default gen_random_uuid(),
  from_user uuid not null references auth.users (id) on delete cascade,
  to_user uuid not null references auth.users (id) on delete cascade,
  kind text not null default 'like',
  created_at timestamptz not null default now(),
  unique (from_user, to_user)
);

create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  user_a uuid not null references auth.users (id) on delete cascade,
  user_b uuid not null references auth.users (id) on delete cascade,
  last_activity timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (user_a, user_b)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references public.matches (id) on delete cascade,
  sender_id uuid not null references auth.users (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now(),
  read_at timestamptz
);

create index if not exists messages_match_created_idx on public.messages (match_id, created_at);

create table if not exists public.blocks (
  blocker_id uuid not null references auth.users (id) on delete cascade,
  blocked_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id)
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users (id) on delete cascade,
  subject_id uuid not null references auth.users (id) on delete cascade,
  category text not null,
  evidence text,
  status text not null default 'open',
  created_at timestamptz not null default now()
);

create index if not exists reports_status_created_idx on public.reports (status, created_at desc);

create table if not exists public.entitlements (
  user_id uuid primary key references auth.users (id) on delete cascade,
  tier text not null default 'free',
  status text not null default 'active',
  expires_at timestamptz,
  updated_at timestamptz not null default now()
);

create table if not exists public.questions (
  id text primary key,
  category text not null,
  text text not null
);

create table if not exists public.answers (
  user_id uuid not null references auth.users (id) on delete cascade,
  question_id text not null references public.questions (id) on delete cascade,
  answer text not null,
  weight integer not null default 2 check (weight between 1 and 3),
  primary key (user_id, question_id)
);

alter table public.profiles enable row level security;
alter table public.preferences enable row level security;
alter table public.likes enable row level security;
alter table public.matches enable row level security;
alter table public.messages enable row level security;
alter table public.blocks enable row level security;
alter table public.reports enable row level security;
alter table public.entitlements enable row level security;
alter table public.answers enable row level security;

do $$
declare
  p record;
begin
  for p in select policyname, tablename from pg_policies where schemaname = 'public' loop
    execute format('drop policy if exists %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;

create policy "profiles readable by all authenticated" on public.profiles
  for select using (auth.uid() is not null and is_active = true);
create policy "profiles self update" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "profiles self insert" on public.profiles
  for insert with check (auth.uid() = id);

create policy "preferences self" on public.preferences
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "likes self" on public.likes
  for all using (auth.uid() = from_user) with check (auth.uid() = from_user);

create policy "matches participant read" on public.matches
  for select using (auth.uid() = user_a or auth.uid() = user_b);
create policy "matches participant insert" on public.matches
  for insert with check (auth.uid() = user_a or auth.uid() = user_b);

create policy "messages participant" on public.messages
  for all using (
    exists (
      select 1 from public.matches m
      where m.id = match_id and (m.user_a = auth.uid() or m.user_b = auth.uid())
    )
  );

create policy "blocks self" on public.blocks
  for all using (auth.uid() = blocker_id) with check (auth.uid() = blocker_id);

create policy "reports reporter insert" on public.reports
  for insert with check (auth.uid() = reporter_id);

create policy "entitlements self read" on public.entitlements
  for select using (auth.uid() = user_id);

create policy "answers self" on public.answers
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);