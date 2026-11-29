import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Badge3D } from "@/components/badge-3d";
import { cn } from "@/lib/utils";

export interface ChatMatch {
  id: string;
  name: string;
  photoUrl?: string | null;
}

export interface ChatMessageRow {
  id: string;
  name: string;
  photoUrl?: string | null;
  preview: string;
  time: string;
  unread?: boolean;
}

export interface ChatListProps {
  matches: ChatMatch[];
  messages: ChatMessageRow[];
}

export function ChatList({ matches, messages }: ChatListProps) {
  return (
    <div className="flex flex-col gap-6">
      {matches.length > 0 && (
        <section>
          <h2 className="mb-3 px-1 text-sm font-semibold text-foreground">Your Matches</h2>
          <div className="no-scrollbar flex gap-4 overflow-x-auto pb-1">
            {matches.map((m) => (
              <Link key={m.id} href={`/messages/${m.id}`} className="flex flex-col items-center gap-1.5">
                <Avatar name={m.name} src={m.photoUrl} size={64} ring />
                <span className="w-16 truncate text-center text-xs text-muted-foreground">{m.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="surface-card divide-y divide-border/60 overflow-hidden">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center gap-2 p-8 text-center">
            <Badge3D kind="empty" size={64} alt="" />
            <p className="text-sm text-muted-foreground">No messages yet — say hello to a match.</p>
          </div>
        ) : (
          messages.map((m) => (
            <Link
              key={m.id}
              href={`/messages/${m.id}`}
              className="flex items-center gap-3 p-4 transition-colors hover:bg-muted/60"
            >
              <Avatar name={m.name} src={m.photoUrl} size={48} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate font-semibold text-foreground">{m.name}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">{m.time}</span>
                </div>
                <p
                  className={cn(
                    "truncate text-sm",
                    m.unread ? "font-medium text-foreground" : "text-muted-foreground",
                  )}
                >
                  {m.preview}
                </p>
              </div>
            </Link>
          ))
        )}
      </section>
    </div>
  );
}