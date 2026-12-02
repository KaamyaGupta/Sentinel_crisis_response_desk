import Link from "next/link";
import { ArrowRight, MapPin, ShieldAlert } from "lucide-react";
import { SampleDataNotice } from "@/components/shared/sample-data-notice";
import { Badge, SeverityBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import type { Severity } from "@/types";

const sampleIndicators = [
  { label: "Shelter intake readiness (Sample data)", value: "78%", pct: "w-[78%]", bar: "bg-teal" },
  { label: "Primary road corridor access (Sample data)", value: "64%", pct: "w-[64%]", bar: "bg-amber" },
  { label: "Relief kit staging coverage (Sample data)", value: "85%", pct: "w-[85%]", bar: "bg-navy" },
];

const sampleSectors = [
  { code: "SEC-N1", area: "North River Ward", state: "Watch", tone: "amber" as const },
  { code: "SEC-C2", area: "Central Civic Hub", state: "Clear", tone: "teal" as const },
  { code: "SEC-E3", area: "East Lowland Basin", state: "Advisory", tone: "amber" as const },
  { code: "SEC-S4", area: "South Transit Corridor", state: "Clear", tone: "teal" as const },
];

const sampleAlerts: {
  id: string;
  title: string;
  area: string;
  severity: Severity;
  guidance: string;
}[] = [
  {
    id: "SMP-ALT-01",
    title: "Riverine embankment water-level watch",
    area: "Low-lying wards along Sector N1 (Sample)",
    severity: "high",
    guidance: "Keep household go-bags ready and review nearest elevated shelter routes.",
  },
  {
    id: "SMP-ALT-02",
    title: "Heavy rainfall & surface drainage advisory",
    area: "East Basin arterial roads (Sample)",
    severity: "medium",
    guidance: "Avoid underpasses during peak downpours and allow priority passage for response vehicles.",
  },
  {
    id: "SMP-ALT-03",
    title: "Scheduled relief staging & water point check",
    area: "Community Hall 3 & Ward 6 school (Sample)",
    severity: "low",
    guidance: "Routine preparedness verification only — no evacuation action required.",
  },
];

export function HomeSituationAndAlerts() {
  return (
    <section aria-labelledby="situation-heading" className="border-y border-line bg-paper/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-teal-deep">
              OPERATIONAL VISIBILITY · PREVIEW
            </p>
            <h2 id="situation-heading" className="mt-2 text-3xl font-semibold tracking-tight text-navy">
              Calm situation awareness and structured public advisories
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              A preview of how regional readiness indicators and public advisories are structured for clarity under stress.
            </p>
          </div>
          <Button href="/disasters" variant="outline" size="sm">
            Hazard safety guides
          </Button>
        </div>

        <SampleDataNotice message="All sector indicators and advisory cards in this preview are illustrative Sample data only — never treat preview figures as live alerts, rescue assignments, or hospital capacities." />

        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle>Regional situation snapshot</CardTitle>
                <p className="mt-1 text-xs text-ink-soft">Illustrative district grid · No live telemetry</p>
              </div>
              <Badge tone="amber">Sample data</Badge>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {sampleSectors.map((sector) => (
                <div key={sector.code} className="rounded-xl border border-line bg-ivory/75 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-ink-soft">{sector.code}</span>
                    <Badge tone={sector.tone} className="text-xs">
                      {sector.state}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm font-medium text-navy">{sector.area}</p>
                  <p className="mt-0.5 text-xs text-ink-soft">Sample data</p>
                </div>
              ))}
            </div>

            <div className="space-y-4 border-t border-line pt-5">
              {sampleIndicators.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="text-navy">{item.label}</span>
                    <span className="font-mono text-xs font-medium text-ink-soft">{item.value}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-mist">
                    <div className={`h-full rounded-full ${item.bar} ${item.pct}`} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="space-y-4 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldAlert className="size-4 text-amber-deep" aria-hidden />
                <CardTitle>Structured advisory preview</CardTitle>
              </div>
              <Badge tone="amber">Sample data</Badge>
            </div>

            <div className="space-y-3">
              {sampleAlerts.map((alert) => (
                <article key={alert.id} className="rounded-xl border border-line bg-ivory/65 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-ink-soft">{alert.id} · Sample data</span>
                    <SeverityBadge severity={alert.severity} />
                  </div>
                  <h4 className="mt-2 text-base font-semibold text-navy">{alert.title}</h4>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-ink-soft">
                    <MapPin className="size-3.5 text-teal-deep" aria-hidden />
                    {alert.area}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink">{alert.guidance}</p>
                </article>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-xs text-ink-soft">
                Sign in to access Citizen alerts and live incident reporting.
              </span>
              <Link
                href="/citizen/alerts"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-deep hover:underline"
              >
                Open Citizen alerts
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
