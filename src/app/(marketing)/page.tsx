import Link from "next/link";

const FEATURES = [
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
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-gradient-brand opacity-20 blur-3xl"
        />
        <div className="container relative grid items-center gap-12 py-24 md:grid-cols-2 md:py-32">
          <div className="animate-fade-up">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-soft">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Now in private beta
            </p>
            <h1 className="text-5xl font-semibold leading-[1.05] md:text-6xl">
              Dating,
              <br />
              <span className="text-gradient">considered.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Velora is for people who want something real. Thoughtful matching, genuine
              conversations, and safety woven into every detail.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/signup"
                className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground shadow-soft transition hover:opacity-90"
              >
                Get started
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-border bg-card px-6 py-3 font-medium text-foreground shadow-soft transition hover:bg-muted"
              >
                How it works
              </Link>
            </div>
          </div>
          <div className="relative animate-fade-up [animation-delay:120ms]">
            <div className="surface-card relative aspect-[4/5] overflow-hidden p-6">
              <div className="absolute inset-0 bg-gradient-brand opacity-90" />
              <div className="relative flex h-full flex-col justify-between text-white">
                <span className="w-fit rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur">
                  Your daily edit
                </span>
                <div>
                  <p className="font-serif text-3xl leading-tight">Someone worth slowing down for.</p>
                  <p className="mt-2 text-sm text-white/80">Curated for you, every morning.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 py-20">
        <div className="container grid gap-6 md:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="surface-card p-6">
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}