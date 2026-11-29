"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, Heart, MapPin, RotateCcw, Sparkles, X } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { INTENT_LABELS, type Profile } from "@/lib/types";
import type { FeedCandidate } from "@/lib/matching";

interface SwipeDeckProps {
  candidates: FeedCandidate[];
}

export function SwipeDeck({ candidates }: SwipeDeckProps) {
  const router = useRouter();
  const [index, setIndex] = React.useState(0);
  const [history, setHistory] = React.useState<FeedCandidate[]>([]);
  const [match, setMatch] = React.useState<Profile | null>(null);
  const [pending, setPending] = React.useState(false);

  const current = candidates[index];

  const advance = React.useCallback(() => {
    setIndex((value) => value + 1);
  }, []);

  const rewind = React.useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      if (last) setIndex((value) => Math.max(0, value - 1));
      return prev.slice(0, -1);
    });
  }, []);

  async function decide(liked: boolean) {
    if (!current || pending) return;
    setPending(true);
    setHistory((prev) => [...prev, current]);
    if (liked) {
      const response = await fetch("/api/likes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ toUserId: current.profile.id, kind: "like" }),
      });
      if (response.ok) {
        const body = (await response.json()) as { matched?: boolean };
        if (body.matched) setMatch(current.profile);
      }
    }
    setPending(false);
    advance();
  }

  if (!current) {
    return (
      <Card className="mx-auto max-w-md p-8 text-center">
        <Sparkles className="mx-auto h-8 w-8 text-primary" />
        <h2 className="mt-3 font-display text-xl font-semibold">You&apos;re all caught up</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Widen your filters or check back later for new people.
        </p>
        <div className="mt-5 flex justify-center gap-3">
          <Button variant="outline" onClick={rewind} disabled={history.length === 0}>
            <RotateCcw className="h-4 w-4" /> Rewind
          </Button>
          <Button onClick={() => router.push("/settings")}>Adjust filters</Button>
        </div>
      </Card>
    );
  }

  const { profile, compatibility } = current;

  return (
    <div className="mx-auto max-w-md">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Discover</h1>
        <Badge variant="success">{compatibility}% match</Badge>
      </div>

      <div className="relative">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={profile.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="overflow-hidden">
              <div className="relative aspect-[4/5] w-full bg-secondary">
                {profile.photos[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.photos[0]}
                    alt=""
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="grid h-full place-items-center">
                    <Avatar name={profile.displayName} size="lg" />
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
                  <div className="flex items-center gap-2">
                    <p className="font-display text-xl font-semibold">{profile.displayName}</p>
                    {profile.verified ? <BadgeCheck className="h-5 w-5" /> : null}
                  </div>
                  <p className="flex items-center gap-1 text-sm">
                    <MapPin className="h-4 w-4" /> {profile.distanceKm} km away
                  </p>
                </div>
              </div>
              <div className="space-y-3 p-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">{INTENT_LABELS[profile.intent]}</Badge>
                  {profile.openToInterracial ? (
                    <Badge variant="outline">Open to every background</Badge>
                  ) : null}
                </div>
                <p className="text-sm text-muted-foreground">{profile.bio}</p>
                {profile.prompts.slice(0, 2).map((prompt) => (
                  <div key={prompt.prompt} className="rounded-md bg-secondary p-3 text-sm">
                    <p className="font-medium">{prompt.prompt}</p>
                    <p className="text-muted-foreground">{prompt.answer}</p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-5 flex items-center justify-center gap-4">
        <Button
          variant="outline"
          size="icon"
          aria-label="Pass"
          onClick={() => decide(false)}
          disabled={pending}
        >
          <X className="h-5 w-5" />
        </Button>
        <Button
          size="icon"
          aria-label="Like"
          onClick={() => decide(true)}
          disabled={pending}
          className="h-14 w-14 rounded-full"
        >
          <Heart className="h-6 w-6" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Rewind"
          onClick={rewind}
          disabled={history.length === 0}
        >
          <RotateCcw className="h-5 w-5" />
        </Button>
      </div>

      {match ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="It's a match"
          className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm rounded-lg bg-card p-6 text-center shadow-surface"
          >
            <div className="mx-auto flex -space-x-3">
              <Avatar name="You" size="lg" />
              <Avatar name={match.displayName} src={match.photos[0]} size="lg" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold">It&apos;s a match</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              You and {match.displayName.split(",")[0]} liked each other.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <Button onClick={() => router.push("/matches")}>Say hello</Button>
              <Button variant="ghost" onClick={() => setMatch(null)}>
                Keep discovering
              </Button>
            </div>
          </motion.div>
        </div>
      ) : null}
    </div>
  );
}