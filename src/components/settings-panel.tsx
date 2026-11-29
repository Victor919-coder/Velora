"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Crown, Download, LogOut, ShieldCheck, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { preferencesSchema } from "@/lib/validation";
import { INTENTS, INTENT_LABELS, type Preferences } from "@/lib/types";

interface SettingsPanelProps {
  preferences: Preferences;
  premium: boolean;
  billingConfigured: boolean;
  blocked: string[];
}

export function SettingsPanel({
  preferences,
  premium,
  billingConfigured,
  blocked,
}: SettingsPanelProps) {
  const router = useRouter();
  const [prefs, setPrefs] = React.useState(preferences);
  const [status, setStatus] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);

  function patch(update: Partial<Preferences>) {
    setPrefs((prev) => ({ ...prev, ...update }));
    setStatus(null);
  }

  async function savePreferences(event: React.FormEvent) {
    event.preventDefault();
    const parsed = preferencesSchema.safeParse(prefs);
    if (!parsed.success) {
      setStatus(parsed.error.issues[0]?.message ?? "Check your filters");
      return;
    }
    setPending(true);
    const response = await fetch("/api/preferences", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });
    setPending(false);
    setStatus(response.ok ? "Filters saved." : "Could not save filters.");
  }

  async function upgrade() {
    setPending(true);
    const response = await fetch("/api/billing", { method: "POST" });
    const body = (await response.json().catch(() => null)) as { url?: string } | null;
    setPending(false);
    if (body?.url) {
      window.location.href = body.url;
      return;
    }
    setStatus(
      billingConfigured
        ? "Billing is not available right now."
        : "Billing is stubbed in this build. Connect Stripe to enable checkout.",
    );
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-5">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
            <Crown className="h-5 w-5 text-primary" /> Membership
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {premium
              ? "You have Premium. Safety features are always free."
              : "Free includes unlimited safety. Premium adds convenience."}
          </p>
          {!premium ? (
            <Button className="mt-4" onClick={upgrade} disabled={pending}>
              {pending ? "Starting…" : "Upgrade to Premium"}
            </Button>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-5">
          <h2 className="font-display text-lg font-semibold">Discovery filters</h2>
          <form className="mt-4 grid gap-4 sm:grid-cols-2" onSubmit={savePreferences}>
            <div>
              <label htmlFor="ageMin" className="mb-1 block text-sm font-medium">
                Min age
              </label>
              <Input
                id="ageMin"
                type="number"
                min={18}
                max={99}
                value={prefs.ageMin}
                onChange={(e) => patch({ ageMin: Number(e.target.value) })}
              />
            </div>
            <div>
              <label htmlFor="ageMax" className="mb-1 block text-sm font-medium">
                Max age
              </label>
              <Input
                id="ageMax"
                type="number"
                min={18}
                max={99}
                value={prefs.ageMax}
                onChange={(e) => patch({ ageMax: Number(e.target.value) })}
              />
            </div>
            <div>
              <label htmlFor="distance" className="mb-1 block text-sm font-medium">
                Distance (km)
              </label>
              <Input
                id="distance"
                type="number"
                min={1}
                max={500}
                value={prefs.distanceKm}
                onChange={(e) => patch({ distanceKm: Number(e.target.value) })}
              />
            </div>
            <div>
              <label htmlFor="intent" className="mb-1 block text-sm font-medium">
                Intent
              </label>
              <select
                id="intent"
                value={prefs.intent}
                onChange={(e) => patch({ intent: e.target.value as Preferences["intent"] })}
                className="h-10 w-full rounded-md border bg-background px-3 text-sm"
              >
                <option value="any">Any</option>
                {INTENTS.map((i) => (
                  <option key={i} value={i}>
                    {INTENT_LABELS[i]}
                  </option>
                ))}
              </select>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={prefs.verifiedOnly}
                onChange={(e) => patch({ verifiedOnly: e.target.checked })}
                className="h-4 w-4"
              />
              Verified profiles only
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={prefs.openToInterracialOnly}
                onChange={(e) => patch({ openToInterracialOnly: e.target.checked })}
                className="h-4 w-4"
              />
              Open to every background only
            </label>
            <div className="sm:col-span-2">
              <Button type="submit" disabled={pending}>
                {pending ? "Saving…" : "Save filters"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-5">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
            <ShieldCheck className="h-5 w-5 text-primary" /> Safety & privacy
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {blocked.length} blocked account{blocked.length === 1 ? "" : "s"}.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => setStatus("Export requested.")}>
              <Download className="h-4 w-4" /> Export my data
            </Button>
            <Button variant="outline" onClick={() => setStatus("Deletion requires email confirmation.")}>
              <Trash2 className="h-4 w-4" /> Delete account
            </Button>
            <Button variant="ghost" onClick={logout}>
              <LogOut className="h-4 w-4" /> Log out
            </Button>
          </div>
        </CardContent>
      </Card>

      {status ? (
        <p role="status" className="text-sm text-primary">
          {status}
        </p>
      ) : null}
    </div>
  );
}