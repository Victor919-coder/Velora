import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <h1 className="font-display text-4xl font-bold tracking-tight">Terms of Service</h1>
      <div className="mt-6 space-y-4 text-sm text-muted-foreground">
        <p>This is a demo project. These terms are a starting point, not legal advice.</p>
        <p>By using Velora you confirm you are at least 18 years old.</p>
        <p>
          You agree not to harass, impersonate, or share explicit content with other members.
          Violations may result in removal.
        </p>
        <p>
          We may update these terms. Continued use after an update constitutes acceptance.
        </p>
      </div>
    </div>
  );
}