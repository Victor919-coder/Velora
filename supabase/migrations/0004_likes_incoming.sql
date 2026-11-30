create policy "likes incoming read" on public.likes
  for select to authenticated using (auth.uid() = to_user);