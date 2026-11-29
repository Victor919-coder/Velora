import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <h1 className="font-display text-4xl font-bold tracking-tight">About Velora</h1>
      <div className="mt-6 space-y-4 text-muted-foreground">
        <p>
          Velora is built for people who are open to connecting across every racial, ethnic,
          and cultural background. We believe the best relationships are built on shared
          values and mutual respect — not on ranking people by race.
        </p>
        <p>
          Our matching combines prompt-based profiles, a compatibility question set, and a
          swipe deck with a daily shortlist. The result is depth without the endless scroll.
        </p>
        <p>
          Safety is a product feature, not an upsell. Reporting, blocking, and verification
          are free for every member.
        </p>
      </div>
    </div>
  );
}