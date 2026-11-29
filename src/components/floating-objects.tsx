"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface FloatItem {
  src: string;
  alt: string;
  /** position in % of container */
  top: string;
  left: string;
  size: number;
  /** parallax speed multiplier */
  depth: number;
  blur?: number;
  delay?: string;
}

const DEFAULT_ITEMS: FloatItem[] = [
  { src: "/icons/3d/heart.webp", alt: "", top: "12%", left: "6%", size: 72, depth: 0.4, delay: "0s" },
  { src: "/icons/3d/sparkle.webp", alt: "", top: "24%", left: "82%", size: 48, depth: 0.7, delay: "1.2s" },
  { src: "/icons/3d/crown.webp", alt: "", top: "58%", left: "10%", size: 64, depth: 0.5, blur: 1.5, delay: "0.6s" },
  { src: "/icons/3d/verified.webp", alt: "", top: "70%", left: "78%", size: 56, depth: 0.8, delay: "1.8s" },
  { src: "/icons/3d/sparkle.webp", alt: "", top: "42%", left: "48%", size: 30, depth: 1, blur: 2.5, delay: "2.4s" },
];

function Sprite({ item, offset }: { item: FloatItem; offset: number }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <div
      className="absolute"
      style={{
        top: item.top,
        left: item.left,
        width: item.size,
        height: item.size,
        transform: `translate3d(0, ${offset * item.depth}px, 0)`,
        filter: item.blur ? `blur(${item.blur}px)` : undefined,
        willChange: "transform",
      }}
    >
      <div
        className="animate-float-icon"
        style={{ animationDelay: item.delay, width: "100%", height: "100%" }}
      >
        <Image
          src={item.src}
          alt={item.alt}
          width={item.size}
          height={item.size}
          className="h-full w-full object-contain"
          onError={() => setFailed(true)}
        />
      </div>
    </div>
  );
}

/**
 * Decorative parallax field of 3D sprites. Renders nothing for users who
 * prefer reduced motion. Sprites that fail to load are dropped silently.
 */
export function FloatingObjects({
  items = DEFAULT_ITEMS,
  className,
}: {
  items?: FloatItem[];
  className?: string;
}) {
  const [offset, setOffset] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    if (mq.matches) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setOffset(window.scrollY * 0.06));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  if (reduced) return null;

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {items.map((item, i) => (
        <Sprite key={`${item.src}-${i}`} item={item} offset={offset} />
      ))}
    </div>
  );
}