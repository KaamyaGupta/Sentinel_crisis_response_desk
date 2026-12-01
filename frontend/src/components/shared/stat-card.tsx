import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StatTone = "neutral" | "teal" | "amber" | "alert" | "navy";

const iconTones: Record<StatTone, string> = {
  neutral: "bg-mist text-navy",
  teal: "bg-teal-soft text-teal-deep",
  amber: "bg-amber-soft text-amber-deep",
  alert: "bg-alert-soft text-alert-deep",
  navy: "bg-navy text-ivory",
};

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "neutral",
  className,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon?: LucideIcon;
  tone?: StatTone;
  className?: string;
}) {
  return (
    <Card className={cn("flex items-start justify-between gap-4", className)}>
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink-soft">{label}</p>
        <p className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy">{value}</p>
        {hint ? <p className="mt-1.5 text-sm text-ink-soft">{hint}</p> : null}
      </div>
      {Icon ? (
        <span className={cn("grid size-10 shrink-0 place-items-center rounded-lg", iconTones[tone])}>
          <Icon className="size-5" aria-hidden />
        </span>
      ) : null}
    </Card>
  );
}
