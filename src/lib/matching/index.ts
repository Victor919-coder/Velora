import type { SupabaseClient } from "@supabase/supabase-js";

export interface DiscoveryProfile {
  id: string;
  displayName: string;
  age: number;
  city: string | null;
  bio: string | null;
  photoUrl: string | null;
  interests: string[];
}

interface ViewerPrefs {
  minAge: number;
  maxAge: number;
}

const DEFAULT_PREFS: ViewerPrefs = { minAge: 18, maxAge: 40 };

/**
 * Returns candidate profiles for the viewer's discovery feed:
 * - excludes the viewer, already-swiped profiles, and blocked pairs
 * - respects the viewer's preferred age range
 */
export async function getDiscoveryFeed(
  supabase: SupabaseClient,
  viewerId: string,
  prefs: ViewerPrefs = DEFAULT_PREFS,
  limit = 20,
): Promise<DiscoveryProfile[]> {
  const { data: swiped } = await supabase
    .from("swipes")
    .select("target_id")
    .eq("swiper_id", viewerId);

  const { data: blocked } = await supabase
    .from("blocks")
    .select("blocked_id, blocker_id")
    .or(`blocker_id.eq.${viewerId},blocked_id.eq.${viewerId}`);

  const excluded = new Set<string>([viewerId]);
  for (const row of swiped ?? []) excluded.add(row.target_id as string);
  for (const row of blocked ?? []) {
    excluded.add(row.blocker_id as string);
    excluded.add(row.blocked_id as string);
  }

  const { data, error } = await supabase
    .from("profiles")
    .select("id, display_name, age, city, bio, photo_url, interests")
    .gte("age", prefs.minAge)
    .lte("age", prefs.maxAge)
    .limit(limit + excluded.size);

  if (error) throw error;

  return (data ?? [])
    .filter((p): p is NonNullable<typeof p> => Boolean(p.id) && !excluded.has(p.id))
    .slice(0, limit)
    .map((p) => ({
      id: p.id,
      displayName: p.display_name ?? "Someone",
      age: p.age ?? 18,
      city: p.city ?? null,
      bio: p.bio ?? null,
      photoUrl: p.photo_url ?? null,
      interests: (p.interests as string[] | null) ?? [],
    }));
}