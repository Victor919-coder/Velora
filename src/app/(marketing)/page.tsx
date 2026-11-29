import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Sparkles,
    title: "Compatibility that goes deeper",
    body: "Prompts and a question set produce a real match percentage — not just a pretty face.",
  },
  {
    icon: HeartHandshake,
    title: "Open to every background",
    body: "Everyone is welcome. An openness signal and background preferences help you find your people — race is never a ranking signal.",
  },
  {
    icon: ShieldCheck,
    title: "Safety is never paywalled",
    body: "Report, block, and verification are free for everyone. Always.",
  },
  {
    icon: MessageCircle,
    title: "Conversations that start",
    body: "Comment on a specific prompt, not just a photo. Better openers, better dates.",
  },
];

export default function HomePage() {
  return (
    <div>
      <section className="mx-auto grid w-full max-w-6xl items-center gap-10 overflow-hidden px-4 py-16 sm:py-24 lg:grid-cols-2">
        <div className="animate-fade-up">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" /> Inclusive by design
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Find your person,
            <br />
            across every background.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Velora pairs real compatibility depth with a genuinely usable free tier and
            mainstream-grade safety. No race-based ranking. No paywalled protection.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/signup">
                Start free <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/login">Log in</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            18+ only · Free to join · Safety features always free
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-6 rounded-full bg-primary/20 blur-3xl" aria-hidden />
          <Card className="relative animate-fade-up">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-display text-lg font-semibold">Amara, 29</p>
                  <p className="text-sm text-muted-foreground">Open to every background</p>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                  92% match
                </span>
              </div>
              <div className="mt-4 space-y-3">
                <div className="rounded-md bg-secondary p-3 text-sm">
                  <p className="font-medium">A perfect Sunday</p>
                  <p className="text-muted-foreground">Farmers market, then nowhere to be.</p>
                </div>
                <div className="rounded-md bg-secondary p-3 text-sm">
                  <p className="font-medium">We&apos;ll get along if</p>
                  <p className="text-muted-foreground">
                    You text back and you&apos;re kind to waiters.
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-center gap-3 text-xs text-muted-foreground">
                <BadgeCheck className="h-4 w-4 text-primary" /> Photo verified
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="border-y bg-secondary/40">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title}>
              <feature.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-3 font-display text-lg font-semibold">{feature.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{feature.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl font-bold tracking-tight">
          A free tier that actually works
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Two well-intentioned people on the free tier can find each other and have a real
          conversation. Premium adds convenience — never safety.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-display text-xl font-semibold">Free, forever</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>Likes, matches, and messaging</li>
                <li>Full report, block, and unmatch</li>
                <li>Photo verification badge</li>
                <li>Compatibility questions</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold">
                <SlidersHorizontal className="h-5 w-5 text-primary" /> Premium
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>Unlimited likes</li>
                <li>See who liked you</li>
                <li>Advanced filters</li>
                <li>Weekly profile boost</li>
              </ul>
            </CardContent>
          </Card>
        </div>
        <div className="mt-10">
          <Button asChild size="lg">
            <Link href="/signup">
              Create your free profile <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}