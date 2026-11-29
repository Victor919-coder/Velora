import type { Metadata } from "next";

export const metadata: Metadata = { title: "Safety" };

const ITEMS = [
  {
    title: "Verified profiles",
    body: "Every member is age-verified (18+) and can earn a photo-verified badge, so you know who you're talking to.",
  },
  {
    title: "You're in control",
    body: "Private by default. You decide who can see your profile, and you can block or report anyone at any time.",
  },
  {
    title: "Report and block",
    body: "One tap blocks a member and removes them from your matches and messages. Reports go straight to our trust and safety team.",
  },
  {
    title: "Meet safely",
    body: "Meet in public, tell a friend your plans, and keep chats inside Velora until you're comfortable.",
  },
];

export default function SafetyPage() {
  return (
    <div className="container py-20">
      <h1 className="text-4xl font-bold">Safety, by design</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        Trust is the foundation of anything real. Velora builds safety into every screen — not as
        an afterthought.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {ITEMS.map((i) => (
          <div key={i.title} className="surface-card p-6">
            <h2 className="text-lg font-bold">{i.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{i.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}