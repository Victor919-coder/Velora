import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMatch, getMessages, getCurrentUser } from "@/lib/data";
import { MessageThread } from "@/components/message-thread";
import { DEMO_USER_ID } from "@/lib/demo-mode";

export const metadata: Metadata = { title: "Conversation" };

export default async function ThreadPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const match = await getMatch(id);
  if (!match) notFound();
  const messages = await getMessages(id);
  const viewer = await getCurrentUser();
  return (
    <MessageThread
      matchId={id}
      profile={match.profile}
      initialMessages={messages}
      viewerId={viewer?.id ?? DEMO_USER_ID}
    />
  );
}