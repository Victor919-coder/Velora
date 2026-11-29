import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { getMatches } from "@/lib/data";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Matches" };

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const minutes = Math.round(diff / 60000);
  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h`;
  return `${Math.round(hours / 24)}d`;
}

export default async function MatchesPage() {
  const matches = await getMatches();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Matches</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        People who liked you back. Say hello with a specific opener.
      </p>

      {matches.length === 0 ? (
        <Card className="mt-6 p-8 text-center">
          <p className="text-sm text-muted-foreground">
            No matches yet. Head to Discover and start liking.
          </p>
        </Card>
      ) : (
        <ul className="mt-6 space-y-3">
          {matches.map((match) => (
            <li key={match.id}>
              <Link href={`/messages/${match.id}`} className="block">
                <Card className="transition-colors hover:border-primary/40">
                  <CardContent className="flex items-center gap-4 p-4">
                    <Avatar
                      name={match.profile.displayName}
                      src={match.profile.photos[0]}
                      size="md"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate font-medium">{match.profile.displayName}</p>
                        <Badge variant="success">{match.compatibility}%</Badge>
                      </div>
                      <p className="truncate text-sm text-muted-foreground">
                        {match.lastMessage ?? "You matched — say hi!"}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-xs text-muted-foreground">
                      {match.unread ? (
                        <span className="h-2 w-2 rounded-full bg-primary" aria-label="Unread" />
                      ) : null}
                      <span>{relativeTime(match.lastMessageAt)}</span>
                      <MessageCircle className="h-4 w-4" aria-hidden />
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