import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface PhoneFrameProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * Pure CSS/SVG phone bezel: 44px outer radius, dark titanium body,
 * dynamic-island notch, side buttons, soft drop shadow, and a screen slot.
 */
export function PhoneFrame({ children, className, style }: PhoneFrameProps) {
  return (
    <div
      className={cn(
        "relative aspect-[9/19.5] w-[240px] rounded-[44px] bg-gradient-to-b from-[#3b3b42] via-[#1a1a1e] to-[#0a0a0c] p-[11px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)]",
        className,
      )}
      style={style}
    >
      <span aria-hidden className="absolute -left-[3px] top-24 h-8 w-[3px] rounded-l-md bg-[#2a2a2e]" />
      <span aria-hidden className="absolute -left-[3px] top-[7.5rem] h-12 w-[3px] rounded-l-md bg-[#2a2a2e]" />
      <span aria-hidden className="absolute -right-[3px] top-32 h-16 w-[3px] rounded-r-md bg-[#2a2a2e]" />

      <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-black">
        {children}
        <span
          aria-hidden
          className="absolute left-1/2 top-2 h-6 w-24 -translate-x-1/2 rounded-full bg-black"
        >
          <span className="absolute right-3 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#111] ring-1 ring-[#222]" />
        </span>
      </div>
    </div>
  );
}