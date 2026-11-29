-- Velora seed data
-- Safe to run repeatedly. Demo profiles are added in Phase 8 once the
-- auth + storage pipeline is wired (profiles.id references auth.users).

insert into public.interests (name)
values
  ('Hiking'),
  ('Coffee'),
  ('Live music'),
  ('Cooking'),
  ('Travel'),
  ('Reading'),
  ('Film'),
  ('Yoga'),
  ('Art'),
  ('Cycling'),
  ('Photography'),
  ('Dancing')
on conflict (name) do nothing;