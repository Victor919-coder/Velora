import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { MessageBubble } from "@/components/message-bubble";
import { MessageComposer } from "@/components/message-composer";
import { DEMO_THREAD } from "@/lib/demo-data";

export const metadata: Metadata = { title: "Conversation" };

function formatTime(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default async function ConversationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  type Row = { id: string; sender_id: string; content: string; created_at: string };
  let rows: Row[] = DEMO_THREAD;

  if (user) {
    const { data: match } = await supabase
      .from("matches")
      .select("id, user_a, user_b")
      .eq("id", id)
      .maybeSingle();

    if (!match || (match.user_a !== user.id && match.user_b !== user.id)) notFound();

    const { data: fetched } = await supabase
      .from("messages")
      .select("id, sender_id, content, created_at")
      .eq("match_id", id)
      .order("created_at", { ascending: true });
    rows = (fetched ?? []) as Row[];
  }

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-2xl flex-col">
      <h1 className="mb-4 text-2xl font-bold">Conversation</h1>
      <div className="flex-1 space-y-3 overflow-y-auto pb-4">
        {(rows ?? []).length === 0 ? (
          <p className="py-16 text-center text-sm text-muted-foreground">
            No messages yet. A thoughtful opener goes a long way.
          </p>
        ) : (
          (rows ?? []).map((m) => (
            <MessageBubble
              key={m.id as string}
              content={m.content as string}
              mine={Boolean(user) && m.sender_id === user?.id}
              time={formatTime(m.created_at as string)}
            />
          ))
        )}
      </div>
      <div className="sticky bottom-0 bg-background/80 py-3 backdrop-blur">
        <MessageComposer matchId={id} />
      </div>
    </div>
  );
}