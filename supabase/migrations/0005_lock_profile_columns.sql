revoke update on public.profiles from authenticated;
revoke insert on public.profiles from authenticated;

grant update (
  display_name, birthdate, age, gender, orientation, pronouns, bio, intent,
  background, open_to_interracial, distance_km, prompts, photos, interests,
  answers, is_active, last_active
) on public.profiles to authenticated;

grant insert (id, display_name, birthdate, age) on public.profiles to authenticated;