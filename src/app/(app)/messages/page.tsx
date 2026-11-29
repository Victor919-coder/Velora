import type { Metadata } from "next";
import Link from "next/link";
import { getMatches } from "@/lib/data";
import { Avatar } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Messages" };

export default async function MessagesPage() {
  const matches = await getMatches();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Messages</h1>
      {matches.length === 0 ? (
        <Card className="mt-6 p-8 text-center text-sm text-muted-foreground">
          No conversations yet.
        </Card>
      ) : (
        <ul className="mt-6 space-y-2">
          {matches.map((match) => (
            <li key={match.id}>
              <Link href={`/messages/${match.id}`} className="block">
                <Card className="transition-colors hover:border-primary/40">
                  <CardContent className="flex items-center gap-3 p-4">
                    <Avatar
                      name={match.profile.displayName}
                      src={match.profile.photos[0]}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-medium">{match.profile.displayName}</p>
                      <p className="truncate text-sm text-muted-foreground">
                        {match.lastMessage ?? "Say hi"}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}