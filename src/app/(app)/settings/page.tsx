"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { cn } from "@/lib/utils";

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-7 w-12 rounded-full transition-colors",
        checked ? "bg-primary" : "bg-muted",
      )}
    >
      <span
        className={cn(
          "absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all",
          checked ? "left-6" : "left-1",
        )}
      />
    </button>
  );
}

export default function SettingsPage() {
  const router = useRouter();
  const [prefs, setPrefs] = useState({ push: true, privateMode: false, showDistance: true });

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      <h1 className="mb-6 text-3xl font-bold">Settings</h1>
      <div className="flex flex-col gap-6">
        <section className="surface-card p-6">
          <h2 className="mb-1 text-lg font-bold">Appearance</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Choose a theme. System follows your device preference.
          </p>
          <ThemeSwitcher />
        </section>

        <section className="surface-card p-6">
          <h2 className="mb-4 text-lg font-bold">Account</h2>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Signed in</span>
            <Button variant="outline" size="sm" onClick={signOut}>
              Sign out
            </Button>
          </div>
        </section>

        <section className="surface-card p-6">
          <h2 className="mb-4 text-lg font-bold">Discovery</h2>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Push notifications</span>
              <Toggle
                label="Push notifications"
                checked={prefs.push}
                onChange={(v) => setPrefs((p) => ({ ...p, push: v }))}
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Show distance</span>
              <Toggle
                label="Show distance"
                checked={prefs.showDistance}
                onChange={(v) => setPrefs((p) => ({ ...p, showDistance: v }))}
              />
            </div>
          </div>
        </section>

        <section className="surface-card p-6">
          <h2 className="mb-4 text-lg font-bold">Privacy &amp; safety</h2>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Private mode</span>
              <Toggle
                label="Private mode"
                checked={prefs.privateMode}
                onChange={(v) => setPrefs((p) => ({ ...p, privateMode: v }))}
              />
            </div>
            <Link href="/safety" className="text-sm font-medium text-primary hover:underline">
              Visit the Safety Center →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}