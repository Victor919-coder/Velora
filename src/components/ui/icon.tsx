"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { fallbackGradient } from "@/lib/images";

export interface IconProps {
  name: string;
  alt?: string;
  size?: number;
  animated?: boolean;
  className?: string;
}

/**
 * Renders a 3D intent icon from /public/icons/intent/<name>.webp via next/image.
 * Falls back to a branded gradient tile (never an emoji or flat SVG) if the
 * asset is missing.
 */
export function Icon({ name, alt, size = 96, animated = false, className }: IconProps) {
  const [failed, setFailed] = useState(false);

  return (
    <span
      className={cn("relative inline-flex items-center justify-center", animated && "animate-float-icon", className)}
      style={{ width: size, height: size }}
    >
      {failed ? (
        <span
          aria-label={alt ?? name}
          role="img"
          className="flex h-full w-full items-center justify-center rounded-2xl text-white"
          style={{ background: fallbackGradient(name), fontSize: size * 0.4, fontWeight: 700 }}
        >
          {name.charAt(0).toUpperCase()}
        </span>
      ) : (
        <Image
          src={`/icons/intent/${name}.webp`}
          alt={alt ?? name}
          width={size}
          height={size}
          className="h-full w-full object-contain"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}