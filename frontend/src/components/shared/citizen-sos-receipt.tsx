import { CheckCircle2 } from "lucide-react";
import { SeverityBadge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils";
import type { Incident } from "@/types";

export function CitizenSosReceipt({
  incident,
  onReset,
}: {
  incident: Incident;
  onReset: () => void;
}) {
  return (
    <Card className="space-y-5 p-6 sm:p-8" aria-live="polite">
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-teal-soft text-teal-deep">
          <CheckCircle2 className="size-6" aria-hidden />
        </span>
        <div>
          <h2 className="text-xl font-semibold text-navy">SOS request logged</h2>
          <p className="mt-1 text-sm text-ink-soft">
            Your report is now visible in the incident coordination queue.
          </p>
        </div>
      </div>

      <dl className="space-y-2.5 rounded-xl border border-line bg-ivory/75 p-4 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <dt className="text-ink-soft">Reference ID</dt>
          <dd className="font-mono text-xs text-navy">{incident._id}</dd>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <dt className="text-ink-soft">Summary</dt>
          <dd className="font-medium text-navy">{incident.title}</dd>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <dt className="text-ink-soft">Location</dt>
          <dd className="text-navy">{incident.location}</dd>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <dt className="text-ink-soft">Severity &amp; status</dt>
          <dd className="flex items-center gap-2">
            <SeverityBadge severity={incident.severity} />
            <StatusBadge status={incident.status} />
          </dd>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <dt className="text-ink-soft">Submitted</dt>
          <dd className="font-mono text-xs text-ink-soft">{formatDateTime(incident.createdAt)}</dd>
        </div>
      </dl>

      <div className="flex flex-wrap gap-3">
        <Button href="/citizen/requests">View my requests</Button>
        <Button variant="outline" onClick={onReset}>
          Submit another request
        </Button>
      </div>
    </Card>
  );
}
