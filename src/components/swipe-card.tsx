import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";

const BLUR =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

export interface SwipeCardProps {
  photoUrl: string;
  name: string;
  age: number;
  verified?: boolean;
  distance?: string;
  traits?: string[];
  chips?: string[];
  className?: string;
}

export function SwipeCard({
  photoUrl,
  name,
  age,
  verified = false,
  distance,
  traits,
  chips = [],
  className,
}: SwipeCardProps) {
  return (
    <div className={cn("relative aspect-[3/4] w-full overflow-hidden rounded-3xl shadow-lift", className)}>
      <Image
        src={photoUrl}
        alt={`${name}, ${age}`}
        fill
        sizes="(max-width: 768px) 100vw, 480px"
        placeholder="blur"
        blurDataURL={BLUR}
        className="object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-scrim" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 text-white">
        <div className="flex items-center gap-1.5">
          <span className="text-[28px] font-bold leading-none">
            {name} <span className="font-semibold">{age}</span>
          </span>
          {verified && <BadgeCheck className="h-6 w-6 text-verified" fill="currentColor" />}
        </div>
        {(distance || traits?.length) ? (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-white/90">
            {distance && <span>{distance}</span>}
            {traits?.map((t) => <span key={t}>{t}</span>)}
          </div>
        ) : null}
        {chips.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-2">
            {chips.map((c) => (
              <Chip key={c} variant="default" size="sm" className="border-primary bg-white text-primary">
                {c}
              </Chip>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}