import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SwipeCard } from "@/components/swipe-card";
import { IntentCard } from "@/components/intent-card";
import { PromoBanner } from "@/components/promo-banner";

const INTENTS = [
  { icon: "heart", label: "Likes you", count: 12 },
  { icon: "sparkles", label: "New matches", count: 8 },
  { icon: "message", label: "Messages", count: 3 },
];

const STEPS = [
  {
    title: "Considered matching",
    body: "A slower, more intentional feed built around compatibility — not endless swiping.",
  },
  {
    title: "Real conversations",
    body: "Thoughtful prompts and shared interests give every match a place to begin.",
  },
  {
    title: "Safety by design",
    body: "Verified profiles, private by default, with blocking and reporting built in.",
  },
];

export default function MarketingPage() {
  return (
    <>
      <section className="hero-glow overflow-hidden">
        <div className="container relative grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
          <div className="animate-fade-up">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-soft">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Now in private beta
            </p>
            <h1 className="text-5xl font-bold leading-[1.05] md:text-6xl">
              Dating,
              <br />
              <span className="text-gradient">considered.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Velora is for people who want something real. Thoughtful matching, genuine
              conversations, and safety woven into every detail.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/signup">Get started</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="#how">How it works</Link>
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm animate-fade-up [animation-delay:120ms]">
            <SwipeCard
              photoUrl="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=80"
              name="Amara"
              age={26}
              verified
              distance="2 miles away"
              traits={["Active", "Designer"]}
              chips={["Hiking", "Coffee", "Live music"]}
            />
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 py-16">
        <div className="container grid gap-4 sm:grid-cols-3">
          {INTENTS.map((it) => (
            <IntentCard key={it.label} icon={it.icon} label={it.label} count={it.count} />
          ))}
        </div>
      </section>

      <section id="how" className="border-t border-border/60 py-20">
        <div className="container">
          <h2 className="mb-10 text-center text-3xl font-bold">How Velora works</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.title} className="surface-card p-6">
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container">
          <PromoBanner text="Invite-only beta — join the waitlist for early access." href="/signup" />
        </div>
      </section>
    </>
  );
}