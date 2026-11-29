"use client";

import { THEMES, useTheme, type Theme, type ThemePreference } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

const PREVIEW: Record<Theme, string> = {
  "rose-glow": "linear-gradient(135deg,#FF6B9A,#FF2D6F)",
  "midnight-orchid": "linear-gradient(135deg,#8B5CF6,#FF2D6F)",
  sunset: "linear-gradient(135deg,#FF8A5B,#FF2D6F)",
  aurora: "linear-gradient(135deg,#34E0C8,#8B5CF6)",
};

const LABEL: Record<Theme, string> = {
  "rose-glow": "Rose Glow",
  "midnight-orchid": "Midnight Orchid",
  sunset: "Sunset",
  aurora: "Aurora",
};

export function ThemeSwitcher() {
  const { preference, setPreference } = useTheme();

  const options: { key: ThemePreference; label: string; preview: string }[] = [
    { key: "system", label: "System", preview: "linear-gradient(135deg,#9CA3AF,#4B5563)" },
    ...THEMES.map((t) => ({ key: t, label: LABEL[t], preview: PREVIEW[t] })),
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {options.map((opt) => {
        const active = preference === opt.key;
        return (
          <button
            key={opt.key}
            type="button"
            aria-pressed={active}
            onClick={() => setPreference(opt.key)}
            className={cn(
              "flex items-center gap-3 rounded-2xl border p-3 text-left transition",
              active
                ? "border-primary bg-secondary shadow-soft"
                : "border-border bg-card hover:border-primary/40",
            )}
          >
            <span
              className="h-9 w-9 shrink-0 rounded-xl shadow-inner"
              style={{ background: opt.preview }}
              aria-hidden
            />
            <span className="text-sm font-medium">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}