"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SwipeCard } from "@/components/swipe-card";
import { ActionBar } from "@/components/action-bar";
import { SegmentedPill, type Segment } from "@/components/segmented-pill";
import { MatchModal } from "@/components/match-modal";
import { Badge3D } from "@/components/badge-3d";
import { DEMO_PROFILES } from "@/lib/demo-data";
import type { DiscoveryProfile } from "@/lib/matching";

export interface DiscoverDeckProps {
  profiles: DiscoveryProfile[];
}

const ME = {
  name: "You",
  photoUrl: DEMO_PROFILES[3]?.photoUrl ?? null,
};

export function DiscoverDeck({ profiles }: DiscoverDeckProps) {
  const router = useRouter();
  const [segment, setSegment] = useState<Segment>("for-you");
  const [index, setIndex] = useState(0);
  const [match, setMatch] = useState<DiscoveryProfile | null>(null);
  const current = profiles[index];

  function advance() {
    setIndex((i) => (i + 1 < profiles.length ? i + 1 : i));
  }

  function like() {
    if (current) setMatch(current);
    advance();
  }

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-6">
      <div className="flex justify-center">
        <SegmentedPill value={segment} onChange={setSegment} />
      </div>

      {current ? (
        <>
          <SwipeCard
            photoUrl={current.photoUrl ?? "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80"}
            name={current.displayName}
            age={current.age}
            verified
            distance={current.city ? `${current.city}` : undefined}
            chips={current.interests.slice(0, 3)}
          />
          <ActionBar onNope={advance} onLike={like} onMessage={() => router.push("/messages")} />
        </>
      ) : (
        <div className="surface-card flex flex-col items-center gap-3 p-10 text-center">
          <Badge3D kind="empty" size={72} alt="" />
          <p className="font-semibold">You&apos;re all caught up</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Check back tomorrow for a fresh, considered edit.
          </p>
        </div>
      )}

      <MatchModal
        open={match !== null}
        onClose={() => setMatch(null)}
        me={ME}
        them={{ name: match?.displayName ?? "", photoUrl: match?.photoUrl ?? null }}
      />
    </div>
  );
}