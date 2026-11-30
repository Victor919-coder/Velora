export const INTENTS = ["long-term", "short-term", "friends", "figuring-out"] as const;
export type Intent = (typeof INTENTS)[number];

export const INTENT_LABELS: Record<Intent, string> = {
  "long-term": "Long-term relationship",
  "short-term": "Short-term, open to long",
  friends: "New friends",
  "figuring-out": "Figuring it out",
};

export const GENDERS = ["woman", "man", "nonbinary", "self-describe"] as const;
export type Gender = (typeof GENDERS)[number];

export const ORIENTATIONS = [
  "straight",
  "gay",
  "lesbian",
  "bisexual",
  "pansexual",
  "asexual",
  "queer",
  "self-describe",
] as const;
export type Orientation = (typeof ORIENTATIONS)[number];

export interface PromptAnswer {
  prompt: string;
  answer: string;
}

export interface Profile {
  id: string;
  displayName: string;
  age: number;
  gender: Gender;
  orientation: Orientation;
  pronouns: string;
  bio: string;
  intent: Intent;
  background: string | null;
  openToInterracial: boolean;
  verified: boolean;
  distanceKm: number;
  prompts: PromptAnswer[];
  photos: string[];
  interests: string[];
  answers?: Answer[] | null;
  lastActive: string;
}

export interface Preferences {
  ageMin: number;
  ageMax: number;
  distanceKm: number;
  intent: Intent | "any";
  verifiedOnly: boolean;
  openToInterracialOnly: boolean;
  backgrounds: string[];
}

export interface Question {
  id: string;
  category: string;
  text: string;
}

export interface Answer {
  questionId: string;
  answer: string;
  weight: number;
}

export interface Match {
  id: string;
  profile: Profile;
  compatibility: number;
  lastMessage: string | null;
  lastMessageAt: string;
  unread: boolean;
}

export interface Message {
  id: string;
  matchId: string;
  senderId: string;
  body: string;
  createdAt: string;
  readAt: string | null;
}

export interface CurrentUser {
  id: string;
  displayName: string;
  premium: boolean;
  verified: boolean;
  isAdmin: boolean;
}

export const DEFAULT_PREFERENCES: Preferences = {
  ageMin: 24,
  ageMax: 40,
  distanceKm: 50,
  intent: "any",
  verifiedOnly: false,
  openToInterracialOnly: false,
  backgrounds: [],
};