"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { fallbackGradient, getInitials } from "@/lib/images";

export interface AvatarProps {
  src?: string | null;
  name: string;
  size?: number;
  ring?: boolean;
  className?: string;
}

export function Avatar({ src, name, size = 48, ring = false, className }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full",
        ring && "ring-2 ring-primary ring-offset-2 ring-offset-background",
        className,
      )}
      style={{ width: size, height: size }}
    >
      {showImage ? (
        <Image
          src={src as string}
          alt={name}
          width={size}
          height={size}
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <span
          aria-label={name}
          role="img"
          className="flex h-full w-full items-center justify-center text-white"
          style={{ background: fallbackGradient(name), fontSize: size * 0.36, fontWeight: 700 }}
        >
          {getInitials(name)}
        </span>
      )}
    </span>
  );
}