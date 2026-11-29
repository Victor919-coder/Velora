"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { cn } from "@/lib/utils";

const HeroHeartScene = dynamic(() => import("@/components/three/hero-heart-scene"), {
  ssr: false,
});

function StaticHeart({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center", className)}>
      <Image
        src="/icons/3d/heart.webp"
        alt=""
        width={320}
        height={320}
        priority
        className="h-full w-full animate-float-phone object-contain"
      />
    </div>
  );
}

/**
 * Lazy 3D hero heart. Falls back to a static WebP when reduced motion is
 * requested, on low-end devices (<=4 hardware threads), or while loading.
 */
export function HeroHeart({ className }: { className?: string }) {
  const [mounted, setMounted] = useState(false);
  const [allow3D, setAllow3D] = useState(false);

  useEffect(() => {
    setMounted(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lowEnd = (navigator.hardwareConcurrency ?? 8) <= 4;
    setAllow3D(!reduced && !lowEnd);
  }, []);

  if (!mounted || !allow3D) return <StaticHeart className={className} />;

  return (
    <div className={className}>
      <HeroHeartScene />
    </div>
  );
}