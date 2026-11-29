import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <div className="container py-20">
      <h1 className="text-4xl font-bold">Privacy Policy</h1>
      <div className="mt-8 max-w-2xl space-y-6 text-sm text-muted-foreground">
        <p>
          Your privacy is not a feature — it is the default. We collect only what we need to
          create your profile, show you matches, and keep the service safe.
        </p>
        <p>
          Your date of birth is used solely to verify you are 18+ and is never shown to other
          members. Your exact location is never shared; only an approximate distance is shown.
        </p>
        <p>
          You can export or delete your data at any time from Settings. Deleting your account
          removes your profile, photos, and messages within 30 days.
        </p>
      </div>
    </div>
  );
}