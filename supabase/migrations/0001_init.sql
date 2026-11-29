-- Velora initial schema
-- 9 tables: profiles, photos, interests, profile_interests, swipes,
--           matches, messages, blocks, reports
-- Includes indexes, foreign keys, row-level security, and the
-- mutual-like trigger that creates a match.

create extension if not exists pgcrypto;

-- ─────────────────────────────────────────────────────────────
-- profiles
-- ─────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id            uuid primary key references auth.users (id) on delete cascade,
  display_name  text not null default 'Someone',
  age           integer not null default 18 check (age between 18 and 120),
  gender        text check (gender in ('woman', 'man', 'nonbinary', 'self_describe')),
  interested_in text check (interested_in in ('women', 'men', 'everyone')),
  city          text,
  bio           text check (char_length(bio) <= 500),
  photo_url     text,
  min_age       integer not null default 18 check (min_age between 18 and 99),
  max_age       integer not null default 40 check (max_age between 18 and 99),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  constraint profiles_age_range check (min_age <= max_age)
);

-- ─────────────────────────────────────────────────────────────
-- photos
-- ─────────────────────────────────────────────────────────────
create table if not exists public.photos (
  id          uuid primary key default gen_random_uuid(),
  profile_id  uuid not null references public.profiles (id) on delete cascade,
  url         text not null,
  position    integer not null default 0,
  created_at  timestamptz not null default now()
);
create index if not exists photos_profile_id_idx on public.photos (profile_id, position);

-- ─────────────────────────────────────────────────────────────
-- interests
-- ─────────────────────────────────────────────────────────────
create table if not exists public.interests (
  id    uuid primary key default gen_random_uuid(),
  name  text not null unique
);

-- ─────────────────────────────────────────────────────────────
-- profile_interests
-- ─────────────────────────────────────────────────────────────
create table if not exists public.profile_interests (
  profile_id   uuid not null references public.profiles (id) on delete cascade,
  interest_id  uuid not null references public.interests (id) on delete cascade,
  primary key (profile_id, interest_id)
);
create index if not exists profile_interests_interest_id_idx
  on public.profile_interests (interest_id);

-- ─────────────────────────────────────────────────────────────
-- swipes
-- ─────────────────────────────────────────────────────────────
create table if not exists public.swipes (
  id          uuid primary key default gen_random_uuid(),
  swiper_id   uuid not null references public.profiles (id) on delete cascade,
  target_id   uuid not null references public.profiles (id) on delete cascade,
  direction   text not null check (direction in ('like', 'pass', 'superlike')),
  created_at  timestamptz not null default now(),
  unique (swiper_id, target_id),
  constraint swipes_no_self check (swiper_id <> target_id)
);
create index if not exists swipes_swiper_id_idx on public.swipes (swiper_id);
create index if not exists swipes_target_id_idx on public.swipes (target_id, direction);

-- ─────────────────────────────────────────────────────────────
-- matches
-- ─────────────────────────────────────────────────────────────
create table if not exists public.matches (
  id          uuid primary key default gen_random_uuid(),
  user_a      uuid not null references public.profiles (id) on delete cascade,
  user_b      uuid not null references public.profiles (id) on delete cascade,
  created_at  timestamptz not null default now(),
  unique (user_a, user_b),
  constraint matches_ordered check (user_a < user_b)
);
create index if not exists matches_user_a_idx on public.matches (user_a);
create index if not exists matches_user_b_idx on public.matches (user_b);

-- ─────────────────────────────────────────────────────────────
-- messages
-- ─────────────────────────────────────────────────────────────
create table if not exists public.messages (
  id          uuid primary key default gen_random_uuid(),
  match_id    uuid not null references public.matches (id) on delete cascade,
  sender_id   uuid not null references public.profiles (id) on delete cascade,
  content     text not null check (char_length(content) between 1 and 2000),
  created_at  timestamptz not null default now(),
  read_at     timestamptz
);
create index if not exists messages_match_id_idx on public.messages (match_id, created_at);

-- ─────────────────────────────────────────────────────────────
-- blocks
-- ─────────────────────────────────────────────────────────────
create table if not exists public.blocks (
  id          uuid primary key default gen_random_uuid(),
  blocker_id  uuid not null references public.profiles (id) on delete cascade,
  blocked_id  uuid not null references public.profiles (id) on delete cascade,
  created_at  timestamptz not null default now(),
  unique (blocker_id, blocked_id),
  constraint blocks_no_self check (blocker_id <> blocked_id)
);
create index if not exists blocks_blocker_id_idx on public.blocks (blocker_id);

-- ─────────────────────────────────────────────────────────────
-- reports
-- ─────────────────────────────────────────────────────────────
create table if not exists public.reports (
  id           uuid primary key default gen_random_uuid(),
  reporter_id  uuid not null references public.profiles (id) on delete cascade,
  reported_id  uuid not null references public.profiles (id) on delete cascade,
  reason       text not null,
  details      text,
  status       text not null default 'open' check (status in ('open', 'reviewing', 'resolved')),
  created_at   timestamptz not null default now(),
  constraint reports_no_self check (reporter_id <> reported_id)
);
create index if not exists reports_reported_id_idx on public.reports (reported_id, status);

-- ─────────────────────────────────────────────────────────────
-- updated_at maintenance
-- ─────────────────────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ─────────────────────────────────────────────────────────────
-- mutual-like → match
-- ─────────────────────────────────────────────────────────────
create or replace function public.handle_mutual_like()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  a uuid;
  b uuid;
begin
  if new.direction not in ('like', 'superlike') then
    return new;
  end if;

  if exists (
    select 1 from public.swipes
    where swiper_id = new.target_id
      and target_id = new.swiper_id
      and direction in ('like', 'superlike')
  ) then
    a := least(new.swiper_id, new.target_id);
    b := greatest(new.swiper_id, new.target_id);
    insert into public.matches (user_a, user_b)
    values (a, b)
    on conflict (user_a, user_b) do nothing;
  end if;

  return new;
end;
$$;

drop trigger if exists swipes_handle_mutual_like on public.swipes;
create trigger swipes_handle_mutual_like
  after insert on public.swipes
  for each row execute function public.handle_mutual_like();

-- ─────────────────────────────────────────────────────────────
-- Row-level security
-- ─────────────────────────────────────────────────────────────
alter table public.profiles          enable row level security;
alter table public.photos            enable row level security;
alter table public.interests         enable row level security;
alter table public.profile_interests enable row level security;
alter table public.swipes            enable row level security;
alter table public.matches           enable row level security;
alter table public.messages          enable row level security;
alter table public.blocks            enable row level security;
alter table public.reports           enable row level security;

-- profiles
drop policy if exists profiles_select_authenticated on public.profiles;
create policy profiles_select_authenticated on public.profiles
  for select to authenticated using (true);

drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own on public.profiles
  for insert to authenticated with check (id = auth.uid());

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- photos
drop policy if exists photos_select_authenticated on public.photos;
create policy photos_select_authenticated on public.photos
  for select to authenticated using (true);

drop policy if exists photos_write_own on public.photos;
create policy photos_write_own on public.photos
  for all to authenticated
  using (profile_id = auth.uid())
  with check (profile_id = auth.uid());

-- interests (readable by all authenticated; writes via service role only)
drop policy if exists interests_select_authenticated on public.interests;
create policy interests_select_authenticated on public.interests
  for select to authenticated using (true);

-- profile_interests
drop policy if exists profile_interests_select_authenticated on public.profile_interests;
create policy profile_interests_select_authenticated on public.profile_interests
  for select to authenticated using (true);

drop policy if exists profile_interests_write_own on public.profile_interests;
create policy profile_interests_write_own on public.profile_interests
  for all to authenticated
  using (profile_id = auth.uid())
  with check (profile_id = auth.uid());

-- swipes
drop policy if exists swipes_select_own on public.swipes;
create policy swipes_select_own on public.swipes
  for select to authenticated using (swiper_id = auth.uid());

drop policy if exists swipes_insert_own on public.swipes;
create policy swipes_insert_own on public.swipes
  for insert to authenticated with check (swiper_id = auth.uid());

-- matches
drop policy if exists matches_select_participant on public.matches;
create policy matches_select_participant on public.matches
  for select to authenticated
  using (auth.uid() = user_a or auth.uid() = user_b);

-- messages
drop policy if exists messages_select_participant on public.messages;
create policy messages_select_participant on public.messages
  for select to authenticated
  using (
    exists (
      select 1 from public.matches m
      where m.id = match_id and (m.user_a = auth.uid() or m.user_b = auth.uid())
    )
  );

drop policy if exists messages_insert_participant on public.messages;
create policy messages_insert_participant on public.messages
  for insert to authenticated
  with check (
    sender_id = auth.uid()
    and exists (
      select 1 from public.matches m
      where m.id = match_id and (m.user_a = auth.uid() or m.user_b = auth.uid())
    )
  );

-- blocks
drop policy if exists blocks_select_own on public.blocks;
create policy blocks_select_own on public.blocks
  for select to authenticated using (blocker_id = auth.uid());

drop policy if exists blocks_insert_own on public.blocks;
create policy blocks_insert_own on public.blocks
  for insert to authenticated with check (blocker_id = auth.uid());

drop policy if exists blocks_delete_own on public.blocks;
create policy blocks_delete_own on public.blocks
  for delete to authenticated using (blocker_id = auth.uid());

-- reports
drop policy if exists reports_insert_own on public.reports;
create policy reports_insert_own on public.reports
  for insert to authenticated with check (reporter_id = auth.uid());

drop policy if exists reports_select_own on public.reports;
create policy reports_select_own on public.reports
  for select to authenticated using (reporter_id = auth.uid());