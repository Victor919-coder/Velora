import type { Metadata } from "next";

export const metadata: Metadata = { title: "Messages" };

export default function MessagesPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold">Messages</h1>
      <p className="mt-2 max-w-lg text-muted-foreground">
        All your conversations in one place. Thoughtful replies beat perfect ones.
      </p>
    </div>
  );
}