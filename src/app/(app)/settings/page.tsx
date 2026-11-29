import type { Metadata } from "next";
import { getBlockedIds, getPreferences, isPremium } from "@/lib/data";
import { isBillingConfigured } from "@/lib/billing";
import { SettingsPanel } from "@/components/settings-panel";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const [preferences, premium, blocked] = await Promise.all([
    getPreferences(),
    isPremium(),
    getBlockedIds(),
  ]);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-2xl font-bold">Settings</h1>
      <div className="mt-6">
        <SettingsPanel
          preferences={preferences}
          premium={premium}
          billingConfigured={isBillingConfigured()}
          blocked={[...blocked]}
        />
      </div>
    </div>
  );
}