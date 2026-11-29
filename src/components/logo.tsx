import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2", className)}>
      <span
        aria-hidden
        className="inline-block h-6 w-6 rounded-full bg-gradient-brand shadow-glow transition-transform group-hover:scale-110"
      />
      <span className="font-serif text-xl font-semibold tracking-tight text-foreground">
        Velora
      </span>
    </Link>
  );
}