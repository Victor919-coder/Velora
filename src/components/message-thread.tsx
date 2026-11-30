"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Send } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SafetyMenu } from "@/components/safety-menu";
import { cn } from "@/lib/utils";
import { IS_DEMO } from "@/lib/demo-mode";
import { createClient } from "@/lib/supabase/client";
import type { Message, Profile } from "@velora/shared";

interface MessageThreadProps {
  matchId: string;
  profile: Profile;
  initialMessages: Message[];
  viewerId: string;
}

interface MessageRow {
  id: string;
  match_id: string;
  sender_id: string;
  body: string;
  created_at: string;
  read_at: string | null;
}

export function MessageThread({
  matchId,
  profile,
  initialMessages,
  viewerId,
}: MessageThreadProps) {
  const router = useRouter();
  const [messages, setMessages] = React.useState(initialMessages);
  const [draft, setDraft] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const endRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  React.useEffect(() => {
    if (IS_DEMO) return;
    const supabase = createClient();

    void supabase
      .from("messages")
      .update({ read_at: new Date().toISOString() })
      .eq("match_id", matchId)
      .neq("sender_id", viewerId)
      .is("read_at", null);

    const channel = supabase
      .channel(`messages:${matchId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `match_id=eq.${matchId}`,
        },
        (payload) => {
          const row = payload.new as MessageRow;
          setMessages((prev) =>
            prev.some((message) => message.id === row.id)
              ? prev
              : [
                  ...prev,
                  {
                    id: row.id,
                    matchId: row.match_id,
                    senderId: row.sender_id,
                    body: row.body,
                    createdAt: row.created_at,
                    readAt: row.read_at ?? null,
                  },
                ],
          );
        },
      )
      .subscribe();

    const onFocus = () => router.refresh();
    window.addEventListener("focus", onFocus);
    return () => {
      window.removeEventListener("focus", onFocus);
      void supabase.removeChannel(channel);
    };
  }, [matchId, viewerId, router]);

  async function send(event: React.FormEvent) {
    event.preventDefault();
    const body = draft.trim();
    if (!body || pending) return;
    setPending(true);
    setDraft("");
    const response = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ matchId, body }),
    });
    setPending(false);
    if (response.ok) {
      const message = (await response.json()) as Message;
      setMessages((prev) => [...prev, message]);
      router.refresh();
    } else {
      setDraft(body);
    }
  }

  return (
    <div className="flex h-[calc(100dvh-13rem)] flex-col">
      <div className="flex items-center gap-3 border-b pb-3">
        <Avatar name={profile.displayName} src={profile.photos[0]} size="sm" />
        <div>
          <p className="font-medium">{profile.displayName}</p>
          <p className="text-xs text-muted-foreground">Matched recently</p>
        </div>
        <div className="ml-auto">
          <SafetyMenu
            subjectId={profile.id}
            subjectName={profile.displayName.split(",")[0] ?? profile.displayName}
          />
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto py-4">
        {messages.length === 0 ? (
          <p className="mx-auto max-w-xs text-center text-sm text-muted-foreground">
            You matched. A specific opener beats &ldquo;hey&rdquo; every time.
          </p>
        ) : null}
        {messages.map((message) => {
          const mine = message.senderId === viewerId;
          return (
            <div
              key={message.id}
              className={cn("flex", mine ? "justify-end" : "justify-start")}
            >
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-2 text-sm",
                  mine
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground",
                )}
              >
                {message.body}
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      <form onSubmit={send} className="flex items-center gap-2 border-t pt-3">
        <Input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={`Message ${profile.displayName.split(",")[0]}…`}
          aria-label="Message"
          maxLength={2000}
        />
        <Button type="submit" size="icon" aria-label="Send" disabled={pending || !draft.trim()}>
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}