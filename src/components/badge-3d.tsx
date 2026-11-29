"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck, Crown, Heart, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export type BadgeKind = "verified" | "crown" | "sparkle" | "heart" | "empty";

const FALLBACK: Record<BadgeKind, { Icon: typeof Heart; className: string }> = {
  verified: { Icon: BadgeCheck, className: "text-verified" },
  crown: { Icon: Crown, className: "text-champagne" },
  sparkle: { Icon: Sparkles, className: "text-accent" },
  heart: { Icon: Heart, className: "text-primary" },
  empty: { Icon: Heart, className: "text-primary/60" },
};

/**
 * A 3D asset from /public/icons/3d with a short entrance animation.
 * Falls back to a branded line icon if the asset is missing.
 */
export function Badge3D({
  kind,
  size = 48,
  alt = "",
  animate = true,
  className,
}: {
  kind: BadgeKind;
  size?: number;
  alt?: string;
  animate?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const fb = FALLBACK[kind];

  const inner = failed ? (
    <fb.Icon
      width={size}
      height={size}
      className={cn(fb.className, "shrink-0")}
      style={{ width: size, height: size }}
      aria-label={alt || kind}
    />
  ) : (
    <Image
      src={`/icons/3d/${kind}.webp`}
      alt={alt}
      width={size}
      height={size}
      className="object-contain"
      onError={() => setFailed(true)}
    />
  );

  return (
    <motion.span
      initial={animate ? { scale: 0.4, opacity: 0 } : false}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 18 }}
      className={cn("inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      {inner}
    </motion.span>
  );
}