"use client";

import { Compass, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export type Segment = "for-you" | "explore";

const OPTIONS: { value: Segment; label: string; icon: typeof Compass }[] = [
  { value: "for-you", label: "For You", icon: Sparkles },
  { value: "explore", label: "Explore", icon: Compass },
];

export interface SegmentedPillProps {
  value: Segment;
  onChange: (value: Segment) => void;
  className?: string;
}

export function SegmentedPill({ value, onChange, className }: SegmentedPillProps) {
  return (
    <div
      role="tablist"
      className={cn("inline-flex rounded-full border border-border bg-card p-1 shadow-soft", className)}
    >
      {OPTIONS.map((opt) => {
        const active = opt.value === value;
        const OptIcon = opt.icon;
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all",
              active
                ? "bg-gradient-primary text-primary-foreground shadow-soft"
                : "bg-transparent text-primary hover:bg-secondary",
            )}
          >
            <OptIcon className="h-4 w-4" />
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}