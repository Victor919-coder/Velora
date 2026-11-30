import { createClient } from "./supabase/server";
import { IS_DEMO, DEMO_USER_ID } from "./demo-mode";
import {
  DEMO_ANSWERS,
  DEMO_CURRENT_USER,
  DEMO_PROFILES,
  DEMO_QUESTIONS,
} from "./demo-data";
import {
  DEFAULT_PREFERENCES,
  compatibility,
  rankFeed,
  type Answer,
  type CurrentUser,
  type FeedCandidate,
  type Match,
  type Message,
  type Preferences,
  type PreferencesInput,
  type Profile,
  type ProfileInput,
  type Question,
} from "@velora/shared";

const DEMO_ME: Profile = {
  id: DEMO_USER_ID,
  displayName: "You",
  age: 30,
  gender: "self-describe",
  orientation: "queer",
  pronouns: "they/them",
  bio: "Here for something real, across every background.",
  intent: "long-term",
  background: "Mixed",
  openToInterracial: true,
  verified: false,
  distanceKm: 0,
  prompts: [],
  photos: [],
  interests: ["Design", "Travel"],
  answers: DEMO_ANSWERS,
  lastActive: new Date().toISOString(),
};

interface DemoState {
  likes: Set<string>;
  matches: Match[];
  messages: Record<string, Message[]>;
  blocks: Set<string>;
  preferences: Preferences;
  profile: Profile;
}

const demoState: DemoState = {
  likes: new Set(),
  matches: [],
  messages: {},
  blocks: new Set(),
  preferences: DEFAULT_PREFERENCES,
  profile: DEMO_ME,
};

function seedDemoMatches() {
  if (demoState.matches.length > 0) return;
  const seeds = ["p-amara", "p-daniel", "p-nadia"];
  demoState.matches = seeds
    .map((id, index) => {
      const profile = DEMO_PROFILES.find((p) => p.id === id);
      if (!profile) return null;
      const match: Match = {
        id: `m-${id}`,
        profile,
        compatibility: compatibility(DEMO_ME, profile),
        lastMessage: index === 0 ? "Your pottery phase is my favorite." : null,
        lastMessageAt: new Date(Date.now() - index * 3600_000).toISOString(),
        unread: index === 0,
      };
      demoState.messages[match.id] = [
        {
          id: `${match.id}-1`,
          matchId: match.id,
          senderId: id,
          body: "Hey! Your prompt about Sundays made me smile.",
          createdAt: new Date(Date.now() - 7200_000).toISOString(),
          readAt: new Date(Date.now() - 7000_000).toISOString(),
        },
        {
          id: `${match.id}-2`,
          matchId: match.id,
          senderId: DEMO_USER_ID,
          body: "Ha, that's the nicest opening I've had all week.",
          createdAt: new Date(Date.now() - 3600_000).toISOString(),
          readAt: new Date(Date.now() - 3000_000).toISOString(),
        },
      ];
      return match;
    })
    .filter((m): m is Match => m !== null);
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  if (IS_DEMO) return DEMO_CURRENT_USER;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: entitlement } = await supabase
    .from("entitlements")
    .select("tier, status, expires_at")
    .eq("user_id", user.id)
    .maybeSingle();
  const { data: profile } = await supabase
    .from("profiles")
    .select("verified, is_admin")
    .eq("id", user.id)
    .maybeSingle();
  const premium =
    entitlement?.status === "active" &&
    (entitlement?.tier === "premium" || entitlement?.tier === "gold");
  return {
    id: user.id,
    displayName: (user.user_metadata?.displayName as string) ?? "Member",
    premium: Boolean(premium),
    verified: Boolean(profile?.verified ?? user.user_metadata?.verified),
    isAdmin: Boolean(profile?.is_admin),
  };
}

export async function getMe(): Promise<Profile> {
  if (IS_DEMO) return demoState.profile;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();
  if (!data) throw new Error("Profile not found");
  return rowToProfile(data);
}

export async function getFeed(): Promise<FeedCandidate[]> {
  const me = await getMe();
  if (IS_DEMO) {
    return rankFeed(me, DEMO_PROFILES, demoState.preferences, demoState.blocks);
  }
  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("profiles")
    .select("*")
    .neq("id", me.id)
    .eq("is_active", true)
    .limit(200);
  const candidates = (rows ?? []).map(rowToProfile);
  const blocked = await getBlockedIds();
  const preferences = await getPreferences();
  return rankFeed(me, candidates, preferences, blocked);
}

export async function getMatches(): Promise<Match[]> {
  if (IS_DEMO) {
    seedDemoMatches();
    return [...demoState.matches].sort((a, b) =>
      a.lastMessageAt < b.lastMessageAt ? 1 : -1,
    );
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];
  const { data: rows } = await supabase
    .from("matches")
    .select("id, user_a, user_b, last_activity")
    .or(`user_a.eq.${user.id},user_b.eq.${user.id}`)
    .order("last_activity", { ascending: false });
  const me = await getMe();
  const matches: Match[] = [];
  for (const row of rows ?? []) {
    const otherId = row.user_a === user.id ? row.user_b : row.user_a;
    const { data: profile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", otherId)
      .maybeSingle();
    if (!profile) continue;
    const other = rowToProfile(profile);
    const { data: last } = await supabase
      .from("messages")
      .select("body, created_at")
      .eq("match_id", row.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    const { data: unread } = await supabase
      .from("messages")
      .select("id")
      .eq("match_id", row.id)
      .neq("sender_id", user.id)
      .is("read_at", null)
      .limit(1);
    matches.push({
      id: row.id,
      profile: other,
      compatibility: compatibility(me, other),
      lastMessage: last?.body ?? null,
      lastMessageAt: last?.created_at ?? row.last_activity,
      unread: (unread ?? []).length > 0,
    });
  }
  return matches;
}

export async function getMatch(id: string): Promise<Match | null> {
  const matches = await getMatches();
  return matches.find((m) => m.id === id) ?? null;
}

export async function getMessages(matchId: string): Promise<Message[]> {
  if (IS_DEMO) {
    seedDemoMatches();
    return demoState.messages[matchId] ?? [];
  }
  const supabase = await createClient();
  const { data } = await supabase
    .from("messages")
    .select("*")
    .eq("match_id", matchId)
    .order("created_at", { ascending: true })
    .limit(500);
  const rows = (data ?? []) as Array<{
    id: string;
    match_id: string;
    sender_id: string;
    body: string;
    created_at: string;
    read_at: string | null;
  }>;
  return rows.map((row) => ({
    id: row.id,
    matchId: row.match_id,
    senderId: row.sender_id,
    body: row.body,
    createdAt: row.created_at,
    readAt: row.read_at ?? null,
  }));
}

export async function markRead(matchId: string): Promise<void> {
  if (IS_DEMO) return;
  const supabase = await createClient();
  const me = await getCurrentUser();
  if (!me) return;
  await supabase
    .from("messages")
    .update({ read_at: new Date().toISOString() })
    .eq("match_id", matchId)
    .neq("sender_id", me.id)
    .is("read_at", null);
}

export async function sendMessage(matchId: string, body: string): Promise<Message> {
  const message: Message = {
    id: `msg-${Date.now()}`,
    matchId,
    senderId: IS_DEMO ? DEMO_USER_ID : (await getCurrentUser())!.id,
    body,
    createdAt: new Date().toISOString(),
    readAt: null,
  };
  if (IS_DEMO) {
    seedDemoMatches();
    demoState.messages[matchId] = [...(demoState.messages[matchId] ?? []), message];
    const match = demoState.matches.find((m) => m.id === matchId);
    if (match) {
      match.lastMessage = body;
      match.lastMessageAt = message.createdAt;
    }
    return message;
  }
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("messages")
    .insert({
      match_id: matchId,
      sender_id: message.senderId,
      body,
    })
    .select("*")
    .single();
  if (error || !data) throw new Error(error?.message ?? "Could not send message");
  return {
    id: data.id as string,
    matchId: data.match_id as string,
    senderId: data.sender_id as string,
    body: data.body as string,
    createdAt: data.created_at as string,
    readAt: (data.read_at as string | null) ?? null,
  };
}

export async function likeUser(toId: string): Promise<{ matched: boolean }> {
  if (IS_DEMO) {
    demoState.likes.add(toId);
    const profile = DEMO_PROFILES.find((p) => p.id === toId);
    const matched = Boolean(profile?.openToInterracial);
    if (matched) {
      seedDemoMatches();
      if (!demoState.matches.some((m) => m.profile.id === toId) && profile) {
        demoState.matches.unshift({
          id: `m-${toId}`,
          profile,
          compatibility: compatibility(demoState.profile, profile),
          lastMessage: null,
          lastMessageAt: new Date().toISOString(),
          unread: false,
        });
      }
    }
    return { matched };
  }
  const supabase = await createClient();
  const me = await getCurrentUser();
  if (!me) throw new Error("Not authenticated");
  const { data: target } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", toId)
    .maybeSingle();
  if (!target) throw new Error("Profile not found");
  await supabase.from("likes").insert({ from_user: me.id, to_user: toId, kind: "like" });
  const { data: reciprocal } = await supabase
    .from("likes")
    .select("id")
    .eq("from_user", toId)
    .eq("to_user", me.id)
    .maybeSingle();
  if (reciprocal) {
    const [a, b] = [me.id, toId].sort();
    await supabase
      .from("matches")
      .upsert({ user_a: a, user_b: b, last_activity: new Date().toISOString() });
    return { matched: true };
  }
  return { matched: false };
}

export async function getProfile(id: string): Promise<Profile | null> {
  if (IS_DEMO) {
    if (id === DEMO_USER_ID) return demoState.profile;
    return DEMO_PROFILES.find((p) => p.id === id) ?? null;
  }
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("*").eq("id", id).maybeSingle();
  return data ? rowToProfile(data) : null;
}

export async function updateProfile(input: ProfileInput): Promise<Profile> {
  if (IS_DEMO) {
    demoState.profile = { ...demoState.profile, ...input, background: input.background ?? null };
    return demoState.profile;
  }
  const supabase = await createClient();
  const me = await getCurrentUser();
  if (!me) throw new Error("Not authenticated");
  const { data } = await supabase
    .from("profiles")
    .update({ ...input, background: input.background ?? null })
    .eq("id", me.id)
    .select("*")
    .single();
  return rowToProfile(data);
}

export async function getPreferences(): Promise<Preferences> {
  if (IS_DEMO) return demoState.preferences;
  const supabase = await createClient();
  const me = await getCurrentUser();
  if (!me) return DEFAULT_PREFERENCES;
  const { data } = await supabase
    .from("preferences")
    .select("*")
    .eq("user_id", me.id)
    .maybeSingle();
  if (!data) return DEFAULT_PREFERENCES;
  return {
    ageMin: data.age_min,
    ageMax: data.age_max,
    distanceKm: data.distance_km,
    intent: data.intent ?? "any",
    verifiedOnly: data.verified_only,
    openToInterracialOnly: data.open_to_interracial_only,
    backgrounds: data.backgrounds ?? [],
  };
}

export async function updatePreferences(input: PreferencesInput): Promise<Preferences> {
  if (IS_DEMO) {
    demoState.preferences = input;
    return input;
  }
  const supabase = await createClient();
  const me = await getCurrentUser();
  if (!me) throw new Error("Not authenticated");
  const row = {
    user_id: me.id,
    age_min: input.ageMin,
    age_max: input.ageMax,
    distance_km: input.distanceKm,
    intent: input.intent,
    verified_only: input.verifiedOnly,
    open_to_interracial_only: input.openToInterracialOnly,
    backgrounds: input.backgrounds,
  };
  await supabase.from("preferences").upsert(row);
  return input;
}

export async function getQuestions(): Promise<Question[]> {
  if (IS_DEMO) return DEMO_QUESTIONS;
  const supabase = await createClient();
  const { data } = await supabase.from("questions").select("*").order("id");
  const rows = (data ?? []) as Array<{ id: string; category: string; text: string }>;
  return rows.map((row) => ({
    id: row.id,
    category: row.category,
    text: row.text,
  }));
}

export async function getAnswers(): Promise<Answer[]> {
  if (IS_DEMO) return demoState.profile.answers ?? [];
  const supabase = await createClient();
  const me = await getCurrentUser();
  if (!me) return [];
  const { data } = await supabase
    .from("answers")
    .select("question_id, answer, weight")
    .eq("user_id", me.id);
  const rows = (data ?? []) as Array<{ question_id: string; answer: string; weight: number }>;
  return rows.map((row) => ({
    questionId: row.question_id,
    answer: row.answer,
    weight: row.weight,
  }));
}

export async function saveAnswer(answer: Answer): Promise<void> {
  if (IS_DEMO) {
    const others = (demoState.profile.answers ?? []).filter(
      (a) => a.questionId !== answer.questionId,
    );
    demoState.profile.answers = [...others, answer];
    return;
  }
  const supabase = await createClient();
  const me = await getCurrentUser();
  if (!me) throw new Error("Not authenticated");
  await supabase.from("answers").upsert({
    user_id: me.id,
    question_id: answer.questionId,
    answer: answer.answer,
    weight: answer.weight,
  });
}

export async function getBlockedIds(): Promise<Set<string>> {
  if (IS_DEMO) return new Set(demoState.blocks);
  const supabase = await createClient();
  const me = await getCurrentUser();
  if (!me) return new Set();
  const { data } = await supabase
    .from("blocks")
    .select("blocked_id")
    .eq("blocker_id", me.id);
  const rows = (data ?? []) as Array<{ blocked_id: string }>;
  return new Set(rows.map((row) => row.blocked_id));
}

export async function blockUser(userId: string): Promise<void> {
  if (IS_DEMO) {
    demoState.blocks.add(userId);
    return;
  }
  const supabase = await createClient();
  const me = await getCurrentUser();
  if (!me) throw new Error("Not authenticated");
  await supabase.from("blocks").upsert({ blocker_id: me.id, blocked_id: userId });
}

export async function reportUser(
  subjectId: string,
  category: string,
  evidence?: string,
): Promise<void> {
  if (IS_DEMO) return;
  const supabase = await createClient();
  const me = await getCurrentUser();
  if (!me) throw new Error("Not authenticated");
  await supabase.from("reports").insert({
    reporter_id: me.id,
    subject_id: subjectId,
    category,
    evidence: evidence ?? null,
  });
}

export async function isPremium(): Promise<boolean> {
  const user = await getCurrentUser();
  return Boolean(user?.premium);
}

function rowToProfile(row: Record<string, unknown>): Profile {
  const photos = (row.photos as string[] | null) ?? [];
  return {
    id: row.id as string,
    displayName: (row.display_name as string) ?? "Member",
    age: (row.age as number) ?? 30,
    gender: (row.gender as Profile["gender"]) ?? "self-describe",
    orientation: (row.orientation as Profile["orientation"]) ?? "queer",
    pronouns: (row.pronouns as string) ?? "",
    bio: (row.bio as string) ?? "",
    intent: (row.intent as Profile["intent"]) ?? "long-term",
    background: (row.background as string | null) ?? null,
    openToInterracial: Boolean(row.open_to_interracial),
    verified: Boolean(row.verified),
    distanceKm: (row.distance_km as number) ?? 0,
    prompts: (row.prompts as Profile["prompts"]) ?? [],
    photos: photos.length > 0 ? photos : [],
    interests: (row.interests as string[] | null) ?? [],
    answers: (row.answers as Answer[] | null) ?? [],
    lastActive: (row.last_active as string) ?? new Date().toISOString(),
  };
}