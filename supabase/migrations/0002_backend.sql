alter table public.profiles add column if not exists is_admin boolean not null default false;

create policy "questions readable by authenticated" on public.questions
  for select to authenticated using (true);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  birth date;
  years integer;
begin
  begin
    birth := nullif(new.raw_user_meta_data->>'birthdate', '')::date;
  exception when others then
    birth := null;
  end;

  years := case when birth is null then null else date_part('year', age(birth)) end;

  insert into public.profiles (id, display_name, birthdate, age)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data->>'displayName', ''), 'Member'),
    birth,
    least(greatest(coalesce(years, 30), 18), 100)
  )
  on conflict (id) do nothing;

  insert into public.preferences (user_id) values (new.id) on conflict (user_id) do nothing;
  insert into public.entitlements (user_id) values (new.id) on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

insert into public.profiles (id, display_name, birthdate)
select
  u.id,
  coalesce(nullif(u.raw_user_meta_data->>'displayName', ''), 'Member'),
  nullif(u.raw_user_meta_data->>'birthdate', '')::date
from auth.users u
where not exists (select 1 from public.profiles p where p.id = u.id)
on conflict (id) do nothing;

insert into public.preferences (user_id)
select u.id from auth.users u
where not exists (select 1 from public.preferences p where p.user_id = u.id)
on conflict (user_id) do nothing;

insert into public.entitlements (user_id)
select u.id from auth.users u
where not exists (select 1 from public.entitlements e where e.user_id = u.id)
on conflict (user_id) do nothing;

revoke update (verified, is_admin) on public.profiles from authenticated;

create or replace function public.touch_match()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.matches set last_activity = now() where id = new.match_id;
  return new;
end;
$$;

drop trigger if exists messages_touch_match on public.messages;
create trigger messages_touch_match
  after insert on public.messages
  for each row execute function public.touch_match();

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'messages'
  ) then
    alter publication supabase_realtime add table public.messages;
  end if;
end $$;

create index if not exists messages_match_sender_read_idx
  on public.messages (match_id, sender_id, read_at);