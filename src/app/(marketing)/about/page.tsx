import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="container py-20">
      <h1 className="text-4xl font-bold">Dating, considered.</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        Velora is a dating experience for people who want something real. We believe a smaller,
        more thoughtful set of introductions beats an endless feed — so we built it that way.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="surface-card p-6">
          <h2 className="text-lg font-bold">Intentional</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            A daily edit of people worth slowing down for, shaped by compatibility.
          </p>
        </div>
        <div className="surface-card p-6">
          <h2 className="text-lg font-bold">Genuine</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Prompts and shared interests give every match a real place to begin.
          </p>
        </div>
        <div className="surface-card p-6">
          <h2 className="text-lg font-bold">Safe</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Verified profiles and private-by-default controls, built in from day one.
          </p>
        </div>
      </div>
    </div>
  );
}