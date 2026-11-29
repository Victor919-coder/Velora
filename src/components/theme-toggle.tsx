"use client";

import { Check } from "lucide-react";
import { THEMES, useTheme } from "./theme-provider";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Theme">
      {THEMES.map((option) => (
        <button
          key={option.id}
          type="button"
          role="radio"
          aria-checked={theme === option.id}
          onClick={() => setTheme(option.id)}
          className={cn(
            "flex items-center justify-between rounded-md border px-3 py-2 text-sm",
            theme === option.id ? "border-primary bg-primary/5" : "border-input",
          )}
        >
          <span>{option.label}</span>
          {theme === option.id ? <Check className="h-4 w-4 text-primary" /> : null}
        </button>
      ))}
    </div>
  );
}