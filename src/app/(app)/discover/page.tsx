import type { Metadata } from "next";

export const metadata: Metadata = { title: "Discover" };

export default function DiscoverPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold">Discover</h1>
      <p className="mt-2 max-w-lg text-muted-foreground">
        Your daily edit of people worth slowing down for. Swipe thoughtfully — Velora only
        shows a small, considered set each day.
      </p>
    </div>
  );
}