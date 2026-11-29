import { cn } from "@/lib/utils";

export interface MessageBubbleProps {
  content: string;
  mine: boolean;
  time: string;
}

export function MessageBubble({ content, mine, time }: MessageBubbleProps) {
  return (
    <div className={cn("flex", mine ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[80%] rounded-3xl px-4 py-2.5 text-sm shadow-soft",
          mine
            ? "rounded-br-md bg-gradient-primary text-primary-foreground"
            : "rounded-bl-md border border-border bg-card text-card-foreground",
        )}
      >
        <p className="whitespace-pre-wrap break-words">{content}</p>
        <p className={cn("mt-1 text-right text-[11px]", mine ? "text-white/80" : "text-muted-foreground")}>
          {time}
        </p>
      </div>
    </div>
  );
}