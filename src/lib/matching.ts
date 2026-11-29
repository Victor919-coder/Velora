import type { Answer, Intent, Preferences, Profile } from "./types";

export function normalize(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function scoreAnswers(mine: Answer[], theirs: Answer[]): number {
  const theirsById = new Map(theirs.map((a) => [a.questionId, a]));
  let earned = 0;
  let possible = 0;

  for (const mineAnswer of mine) {
    const other = theirsById.get(mineAnswer.questionId);
    if (!other) continue;
    const weight = Math.max(mineAnswer.weight, other.weight);
    possible += weight;
    if (normalize(mineAnswer.answer) === normalize(other.answer)) {
      earned += weight;
    }
  }

  if (possible === 0) return 0;
  return Math.round((earned / possible) * 100);
}

export function compatibility(me: Profile, them: Profile): number {
  const answerScore = scoreAnswers(me.answers ?? [], them.answers ?? []);
  const sharedInterests = them.interests.filter((i) =>
    me.interests.map(normalize).includes(normalize(i)),
  ).length;
  const interestScore = Math.min(100, sharedInterests * 25);
  const openness = me.openToInterracial && them.openToInterracial ? 100 : 60;

  return Math.round(answerScore * 0.6 + interestScore * 0.25 + openness * 0.15);
}

function withinIntent(a: Intent, b: Intent): boolean {
  if (a === "figuring-out" || b === "figuring-out") return true;
  return a === b;
}

export function passesPreferences(
  me: Profile,
  them: Profile,
  prefs: Preferences,
  blocked: Set<string>,
): boolean {
  if (them.id === me.id) return false;
  if (blocked.has(them.id)) return false;
  if (them.age < prefs.ageMin || them.age > prefs.ageMax) return false;
  if (them.distanceKm > prefs.distanceKm) return false;
  if (prefs.verifiedOnly && !them.verified) return false;
  if (prefs.openToInterracialOnly && !them.openToInterracial) return false;
  if (prefs.intent !== "any" && !withinIntent(prefs.intent, them.intent)) return false;
  if (prefs.backgrounds.length > 0 && them.background) {
    if (!prefs.backgrounds.map(normalize).includes(normalize(them.background))) return false;
  }
  return true;
}

export interface FeedCandidate {
  profile: Profile;
  compatibility: number;
}

export function rankFeed(
  me: Profile,
  candidates: Profile[],
  prefs: Preferences,
  blocked: Set<string> = new Set(),
): FeedCandidate[] {
  return candidates
    .filter((them) => passesPreferences(me, them, prefs, blocked))
    .map((profile) => ({ profile, compatibility: compatibility(me, profile) }))
    .sort((a, b) => {
      if (b.compatibility !== a.compatibility) return b.compatibility - a.compatibility;
      return a.profile.distanceKm - b.profile.distanceKm;
    });
}

export function dailyShortlist(feed: FeedCandidate[], limit = 5): FeedCandidate[] {
  return feed.slice(0, limit);
}