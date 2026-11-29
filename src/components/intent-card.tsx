import { User } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export interface IntentCardProps {
  icon: string;
  label: string;
  count: number;
  className?: string;
}

export function IntentCard({ icon, label, count, className }: IntentCardProps) {
  return (
    <div className={cn("surface-card relative grid grid-cols-2 items-center p-5", className)}>
      <div className="flex justify-center">
        <Icon name={icon} alt={label} size={96} animated />
      </div>
      <div className="flex flex-col items-end gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-primary">
          <User className="h-3.5 w-3.5" />
          {count}
        </span>
        <span className="text-right text-[13px] font-semibold text-foreground">{label}</span>
      </div>
    </div>
  );
}