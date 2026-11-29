import type { Metadata } from "next";

export const metadata: Metadata = { title: "Conversation" };

export default async function ConversationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div>
      <h1 className="text-3xl font-semibold">Conversation</h1>
      <p className="mt-2 max-w-lg text-muted-foreground">
        You&apos;re viewing conversation <span className="font-mono text-foreground">{id}</span>.
        Messages will appear here in real time.
      </p>
    </div>
  );
}