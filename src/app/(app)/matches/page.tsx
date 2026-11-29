import type { Metadata } from "next";

export const metadata: Metadata = { title: "Matches" };

export default function MatchesPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold">Matches</h1>
      <p className="mt-2 max-w-lg text-muted-foreground">
        The people who liked you back. A match is the beginning of a conversation, not the end
        of the search.
      </p>
    </div>
  );
}