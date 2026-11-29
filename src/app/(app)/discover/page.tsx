import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { getDiscoveryFeed } from "@/lib/matching";
import { DEMO_PROFILES } from "@/lib/demo-data";
import { DiscoverDeck } from "@/components/discover-deck";

export const metadata: Metadata = { title: "Discover" };

export default async function DiscoverPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let profiles: Awaited<ReturnType<typeof getDiscoveryFeed>> = [];
  if (user) {
    try {
      profiles = await getDiscoveryFeed(supabase, user.id);
    } catch {
      profiles = [];
    }
  }
  if (profiles.length === 0) profiles = DEMO_PROFILES;

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Discover</h1>
      <DiscoverDeck profiles={profiles} />
    </div>
  );
}