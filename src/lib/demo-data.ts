import type { DiscoveryProfile } from "@/lib/matching";

/** Demo content used for previews and screenshot capture (no Supabase required). */
export const DEMO_PROFILES: DiscoveryProfile[] = [
  {
    id: "demo-1",
    displayName: "Amara",
    age: 26,
    city: "San Francisco",
    bio: "Designer, weekend hiker, always hunting for the best flat white.",
    photoUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=80",
    interests: ["Hiking", "Coffee", "Live music"],
  },
  {
    id: "demo-2",
    displayName: "Priya",
    age: 29,
    city: "Oakland",
    bio: "Product manager by day, pottery teacher by night.",
    photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80",
    interests: ["Pottery", "Travel", "Cooking"],
  },
  {
    id: "demo-3",
    displayName: "Noah",
    age: 31,
    city: "Berkeley",
    bio: "Architect. I will absolutely talk your ear off about light.",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    interests: ["Architecture", "Film", "Cycling"],
  },
  {
    id: "demo-4",
    displayName: "Sofia",
    age: 27,
    city: "San Jose",
    bio: "Pastry chef with a soft spot for old bookstores.",
    photoUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80",
    interests: ["Baking", "Reading", "Yoga"],
  },
];

export const DEMO_MATCHES = [
  { id: "demo-1", name: "Amara", photoUrl: DEMO_PROFILES[0]?.photoUrl ?? null },
  { id: "demo-2", name: "Priya", photoUrl: DEMO_PROFILES[1]?.photoUrl ?? null },
  { id: "demo-3", name: "Noah", photoUrl: DEMO_PROFILES[2]?.photoUrl ?? null },
];

export const DEMO_MESSAGES = [
  {
    id: "demo-1",
    name: "Amara",
    photoUrl: DEMO_PROFILES[0]?.photoUrl ?? null,
    preview: "That hike sounds incredible — where was it?",
    time: "2m",
    unread: true,
  },
  {
    id: "demo-2",
    name: "Priya",
    photoUrl: DEMO_PROFILES[1]?.photoUrl ?? null,
    preview: "You: I found a great little ceramics studio.",
    time: "1h",
  },
  {
    id: "demo-3",
    name: "Noah",
    photoUrl: DEMO_PROFILES[2]?.photoUrl ?? null,
    preview: "Loved your take on the new exhibit.",
    time: "3h",
  },
];

export const DEMO_THREAD = [
  { id: "m1", sender_id: "demo-1", content: "Hey! Your profile made me smile — that photo is stunning.", created_at: "2026-01-01T10:00:00Z" },
  { id: "m2", sender_id: "me", content: "Thank you! That was taken on a hike in Marin.", created_at: "2026-01-01T10:02:00Z" },
  { id: "m3", sender_id: "demo-1", content: "Marin is the best. Which trail?", created_at: "2026-01-01T10:03:00Z" },
];