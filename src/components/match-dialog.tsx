"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { Profile } from "@velora/shared";

interface MatchDialogProps {
  profile: Profile;
  onClose: () => void;
}

export function MatchDialog({ profile, onClose }: MatchDialogProps) {
  const router = useRouter();
  const primaryRef = React.useRef<HTMLButtonElement>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    primaryRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = containerRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="match-dialog-title"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-sm rounded-lg bg-card p-6 text-center shadow-surface"
      >
        <div className="mx-auto flex -space-x-3">
          <Avatar name="You" size="lg" />
          <Avatar name={profile.displayName} src={profile.photos[0]} size="lg" />
        </div>
        <h2 id="match-dialog-title" className="mt-4 font-display text-2xl font-bold">
          It&apos;s a match
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          You and {profile.displayName.split(",")[0]} liked each other.
        </p>
        <div className="mt-5 flex flex-col gap-2">
          <Button ref={primaryRef} onClick={() => router.push("/matches")}>
            Say hello
          </Button>
          <Button variant="ghost" onClick={onClose}>
            Keep discovering
          </Button>
        </div>
      </motion.div>
    </div>
  );
}