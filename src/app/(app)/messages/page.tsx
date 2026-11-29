import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { ChatList, type ChatMatch, type ChatMessageRow } from "@/components/chat-list";
import { DEMO_MATCHES, DEMO_MESSAGES } from "@/lib/demo-data";

export const metadata: Metadata = { title: "Messages" };

export default async function MessagesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let matches: ChatMatch[] = [];
  let messages: ChatMessageRow[] = [];
  if (user) {
    const { data: rows } = await supabase
      .from("matches")
      .select("id, user_a, user_b")
      .or(`user_a.eq.${user.id},user_b.eq.${user.id}`);
    const otherIds = (rows ?? []).map((r) => (r.user_a === user.id ? r.user_b : r.user_a));
    if (otherIds.length > 0) {
      const { data: profiles } = await supabase
        .from("profiles")
        .select("id, display_name, photo_url")
        .in("id", otherIds);
      const byId = new Map((profiles ?? []).map((p) => [p.id as string, p]));
      matches = (rows ?? []).map((r) => {
        const otherId = r.user_a === user.id ? r.user_b : r.user_a;
        const p = byId.get(otherId as string);
        return {
          id: r.id as string,
          name: (p?.display_name as string | undefined) ?? "Someone",
          photoUrl: (p?.photo_url as string | null | undefined) ?? null,
        };
      });
      messages = matches.map((m) => ({
        id: m.id,
        name: m.name,
        photoUrl: m.photoUrl,
        preview: "Start the conversation",
        time: "",
      }));
    }
  }

  if (!user) {
    matches = DEMO_MATCHES;
    messages = DEMO_MESSAGES;
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Messages</h1>
      <ChatList matches={matches} messages={messages} />
    </div>
  );
}