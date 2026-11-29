import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <h1 className="font-display text-4xl font-bold tracking-tight">Privacy</h1>
      <div className="mt-6 space-y-4 text-sm text-muted-foreground">
        <p>This is a demo project. This policy is a starting point, not legal advice.</p>
        <p>
          We collect only what matching and safety require: profile details, preferences, and
          the content you choose to share.
        </p>
        <p>
          You can export or delete your data from Settings. Deletion removes your profile,
          messages, and media from active systems.
        </p>
        <p>
          We do not sell your personal data. Location is stored at coarse resolution, never
          as an exact coordinate.
        </p>
      </div>
    </div>
  );
}