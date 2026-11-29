import type { Metadata } from "next";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold">Settings</h1>
      <p className="mt-2 max-w-lg text-muted-foreground">
        Manage your account, discovery preferences, privacy, and safety controls — all in one
        place.
      </p>
    </div>
  );
}