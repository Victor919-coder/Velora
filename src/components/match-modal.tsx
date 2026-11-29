"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";

const BRAND_COLORS = ["#FF2D6F", "#FF6B9A", "#8B5CF6", "#FFC94D", "#34E0C8"];

export interface MatchPerson {
  name: string;
  photoUrl: string | null;
}

interface MatchModalProps {
  open: boolean;
  onClose: () => void;
  me: MatchPerson;
  them: MatchPerson;
}

const FALLBACK_PHOTO = "/icons/3d/heart.webp";

function burst() {
  confetti({
    particleCount: 140,
    spread: 78,
    origin: { y: 0.62 },
    colors: BRAND_COLORS,
    scalar: 1.05,
    ticks: 220,
  });
  window.setTimeout(() => {
    confetti({ particleCount: 70, angle: 60, spread: 60, origin: { x: 0, y: 0.7 }, colors: BRAND_COLORS });
    confetti({ particleCount: 70, angle: 120, spread: 60, origin: { x: 1, y: 0.7 }, colors: BRAND_COLORS });
  }, 220);
}

export function MatchModal({ open, onClose, me, them }: MatchModalProps) {
  const [phase, setPhase] = useState<"idle" | "fly" | "burst">("idle");

  const particles = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => {
        const angle = (i / 10) * Math.PI * 2;
        const dist = 120 + (i % 3) * 40;
        return { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, delay: i * 0.03 };
      }),
    [],
  );

  useEffect(() => {
    if (!open) {
      setPhase("idle");
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate?.(30);
    }
    if (reduced) {
      setPhase("burst");
      return;
    }
    setPhase("fly");
    const t1 = window.setTimeout(() => {
      setPhase("burst");
      burst();
    }, 650);
    return () => window.clearTimeout(t1);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-border bg-card p-8 text-center shadow-lift"
            initial={{ scale: 0.9, y: 16, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold">It&apos;s a match!</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              You and {them.name} liked each other.
            </p>

            <div className="relative mx-auto mt-8 flex h-40 w-full items-center justify-center">
              <motion.div
                className="absolute h-28 w-28 overflow-hidden rounded-full border-4 border-card shadow-lift"
                initial={phase === "idle" ? false : { x: -140, opacity: 0 }}
                animate={{ x: phase === "fly" || phase === "burst" ? -28 : -140, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
              >
                <Image src={me.photoUrl ?? FALLBACK_PHOTO} alt={me.name} fill className="object-cover" />
              </motion.div>
              <motion.div
                className="absolute h-28 w-28 overflow-hidden rounded-full border-4 border-card shadow-lift"
                initial={phase === "idle" ? false : { x: 140, opacity: 0 }}
                animate={{ x: phase === "fly" || phase === "burst" ? 28 : 140, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
              >
                <Image src={them.photoUrl ?? FALLBACK_PHOTO} alt={them.name} fill className="object-cover" />
              </motion.div>

              {phase === "burst" &&
                particles.map((p, i) => (
                  <motion.img
                    key={i}
                    src="/icons/3d/particle-heart.webp"
                    alt=""
                    className="pointer-events-none absolute h-6 w-6"
                    initial={{ x: 0, y: 0, scale: 0.2, opacity: 1 }}
                    animate={{ x: p.x, y: p.y, scale: 1, opacity: 0 }}
                    transition={{ duration: 1.1, delay: p.delay, ease: "easeOut" }}
                  />
                ))}
            </div>

            <div className="mt-8 flex flex-col gap-2">
              <Button onClick={onClose}>Send a message</Button>
              <Button variant="ghost" onClick={onClose}>
                Keep swiping
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}