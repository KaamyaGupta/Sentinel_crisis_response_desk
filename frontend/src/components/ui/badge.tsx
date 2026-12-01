import type { IncidentStatus, Severity } from "@/types";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "teal" | "amber" | "alert" | "navy";

const tones: Record<Tone, string> = {
  neutral: "bg-mist text-navy",
  teal: "bg-teal-soft text-teal-deep",
  amber: "bg-amber-soft text-amber-deep",
  alert: "bg-alert-soft text-alert-deep",
  navy: "bg-navy text-ivory",
};

export function Badge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-sm font-medium capitalize",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

const severityTone: Record<Severity, Tone> = {
  low: "teal",
  medium: "neutral",
  high: "amber",
  critical: "alert",
};

const statusTone: Record<IncidentStatus, Tone> = {
  reported: "neutral",
  "in-progress": "amber",
  resolved: "teal",
  closed: "navy",
};

const statusLabel: Record<IncidentStatus, string> = {
  reported: "Reported",
  "in-progress": "In progress",
  resolved: "Resolved",
  closed: "Closed",
};

export function SeverityBadge({ severity }: { severity: Severity }) {
  return <Badge tone={severityTone[severity]}>{severity}</Badge>;
}

export function StatusBadge({ status }: { status: IncidentStatus }) {
  return <Badge tone={statusTone[status]}>{statusLabel[status]}</Badge>;
}
