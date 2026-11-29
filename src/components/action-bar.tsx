"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart, MessageCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

const SPRING = { type: "spring", stiffness: 300, damping: 25 } as const;

export interface ActionBarProps {
  onNope: () => void;
  onMessage: () => void;
  onLike: () => void;
  className?: string;
}

export function ActionBar({ onNope, onMessage, onLike, className }: ActionBarProps) {
  const reduce = useReducedMotion();
  const press = reduce ? undefined : { scale: 0.98 };

  return (
    <div className={cn("flex items-end justify-center gap-5", className)}>
      <motion.button
        type="button"
        aria-label="Nope"
        onClick={onNope}
        whileTap={press}
        transition={SPRING}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-soft"
      >
        <X className="h-5 w-5" />
      </motion.button>

      <motion.button
        type="button"
        aria-label="Message"
        onClick={onMessage}
        whileTap={press}
        transition={SPRING}
        className="-translate-y-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-whatsapp to-emerald-500 text-white shadow-lift"
      >
        <MessageCircle className="h-7 w-7" />
      </motion.button>

      <motion.button
        type="button"
        aria-label="Like"
        onClick={onLike}
        whileTap={press}
        transition={SPRING}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-primary shadow-soft"
      >
        <Heart className="h-5 w-5" />
      </motion.button>
    </div>
  );
}