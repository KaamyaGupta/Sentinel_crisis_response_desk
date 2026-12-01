import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function PlannedFeature({
  title = "Planned feature",
  description,
  items,
  statusLabel = "Planned / Not available yet",
  action,
}: {
  title?: string;
  description: string;
  items?: string[];
  statusLabel?: string;
  action?: React.ReactNode;
}) {
  return (
    <Card className="border-dashed bg-ivory/70 p-6">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="grid size-9 place-items-center rounded-lg bg-teal-soft text-teal-deep">
          <Clock className="size-4" aria-hidden />
        </span>
        <Badge tone="teal">{statusLabel}</Badge>
      </div>
      <h2 className="mt-4 text-lg font-semibold text-navy">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">{description}</p>
      {items && items.length > 0 ? (
        <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm text-navy">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </Card>
  );
}
