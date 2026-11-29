import type { Metadata } from "next";
import { getFeed } from "@/lib/data";
import { SwipeDeck } from "@/components/swipe-deck";

export const metadata: Metadata = { title: "Discover" };

export default async function DiscoverPage() {
  const candidates = await getFeed();
  return <SwipeDeck candidates={candidates} />;
}