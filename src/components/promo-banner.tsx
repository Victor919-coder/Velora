import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Badge3D } from "@/components/badge-3d";
import { cn } from "@/lib/utils";

export interface PromoBannerProps {
  text: string;
  href?: string;
  onCta?: () => void;
  className?: string;
}

export function PromoBanner({ text, href, onCta, className }: PromoBannerProps) {
  const content = (
    <>
      <Badge3D kind="crown" size={28} alt="" />
      <span className="flex-1 text-sm font-medium text-white">{text}</span>
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white">
        <ChevronRight className="h-4 w-4" />
      </span>
    </>
  );

  const base = cn(
    "flex w-full items-center gap-3 rounded-2xl bg-gradient-primary px-4 py-3 shadow-soft",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={base}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onCta} className={base}>
      {content}
    </button>
  );
}