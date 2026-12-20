"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  HeartHandshake,
  Home,
  Wrench,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { SampleDataNotice } from "@/components/shared/sample-data-notice";
import { StatCard } from "@/components/shared/stat-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardText, CardTitle } from "@/components/ui/card";
import { Timeline } from "@/components/ui/timeline";
import { fetchIncidents } from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import { cn } from "@/lib/utils";

const restorationBars = [
  { label: "Clean drinking water & handpumps (Sample)", pct: 86, detail: "6 of 7 wards reconnected", bar: "bg-teal" },
  { label: "Household electricity feeders (Sample)", pct: 74, detail: "Primary feeders energised", bar: "bg-teal" },
  { label: "Neighbourhood roads & culverts (Sample)", pct: 65, detail: "Debris cleared on main lanes", bar: "bg-amber" },
  { label: "Primary schools & clinics reopened (Sample)", pct: 80, detail: "Safety checks nearly complete", bar: "bg-navy" },
];

const recoveryMilestones = [
  {
    title: "Drinking water testing completed in North River Ward (Sample)",
    detail: "Community standposts flushed and cleared for household use.",
    time: "Sample · Day 4 of recovery",
  },
  {
    title: "Mobile document & relief grant desk opened at Ward 6 (Sample)",
    detail: "Helping families replace lost ID cards and submit repair applications.",
    time: "Sample · Day 3 of recovery",
  },
  {
    title: "Primary school classrooms cleaned & inspected (Sample)",
    detail: "Volunteer crews and civic engineers verified structural safety.",
    time: "Sample · Day 2 of recovery",
  },
  {
    title: "Transition from emergency response to neighbourhood rebuilding (Sample)",
    detail: "Immediate rescue phase closed; recovery teams active on ground.",
    time: "Sample · Day 1 of recovery",
  },
];

const recoveryWorkstreams = [
  { title: "Damage assessment", detail: "Review ward-by-ward housing, school, and road surveys.", href: "/recovery/damage-assessment", icon: ClipboardCheck },
  { title: "Service restoration", detail: "Follow water, power, telecoms, and road reconnection.", href: "/recovery/restoration", icon: Wrench },
  { title: "Household assistance", detail: "Explore housing repair grants, livelihood kits, and aid camps.", href: "/recovery/assistance", icon: HeartHandshake },
  { title: "Recovery reports", detail: "Read transparent community progress updates and outcomes.", href: "/recovery/reports", icon: FileText },
];

export function RecoveryDashboardView() {
  const [resolvedCount, setResolvedCount] = useState<number | null>(null);

  useEffect(() => {
    const token = getValidToken();
    if (!token) return;
    fetchIncidents(token)
      .then((res) => {
        const done = (res.incidents ?? []).filter(
          (i) => i.status === "resolved" || i.status === "closed",
        ).length;
        setResolvedCount(done);
      })
      .catch(() => setResolvedCount(null));
  }, []);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Recovery Workspace"
        title="Rebuilding together, step by step"
        description="A calm view of neighbourhood recovery: essential services coming back online, damage surveys, and support reaching households."
      />

      <SampleDataNotice message="The restoration percentages, household counts, and milestone timelines below are illustrative Sample data. Only the resolved-case count comes from the live incident service." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Cases closed / resolved"
          value={resolvedCount === null ? "—" : resolvedCount}
          hint="Live Incident Service"
          icon={CheckCircle2}
          tone="teal"
        />
        <StatCard label="Essential services restored (Sample)" value="76%" hint="Sample data" icon={Wrench} tone="teal" />
        <StatCard label="Ward surveys completed (Sample)" value="14 / 18" hint="Sample data" icon={ClipboardCheck} tone="navy" />
        <StatCard label="Households assisted (Sample)" value="412" hint="Sample data" icon={Home} tone="amber" />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="space-y-5 p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle>Essential community services coming back</CardTitle>
              <p className="mt-1 text-xs text-ink-soft">Progress across water, power, access, and local schools</p>
            </div>
            <Badge tone="amber" className="text-xs">Sample data</Badge>
          </div>

          <div className="space-y-4">
            {restorationBars.map((item) => (
              <div key={item.label} className="space-y-1.5 rounded-xl border border-line bg-ivory/65 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-medium text-navy">{item.label}</span>
                  <span className="font-mono text-xs font-semibold text-teal-deep">{item.pct}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-mist" role="progressbar" aria-valuenow={item.pct} aria-valuemin={0} aria-valuemax={100}>
                  <div className={cn("h-full rounded-full transition-all", item.bar)} style={{ width: `${item.pct}%` }} />
                </div>
                <p className="text-xs text-ink-soft">{item.detail}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-5 p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
            <CardTitle>Recent recovery milestones</CardTitle>
            <Badge tone="amber" className="text-xs">Sample data</Badge>
          </div>
          <Timeline items={recoveryMilestones} />
        </Card>
      </div>

      <section aria-labelledby="recovery-links-heading" className="space-y-4">
        <h2 id="recovery-links-heading" className="text-xl font-semibold text-navy">
          Recovery workstreams
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recoveryWorkstreams.map((ws) => {
            const Icon = ws.icon;
            return (
              <Link key={ws.href} href={ws.href} className="group block">
                <Card className="h-full p-5 transition-colors group-hover:border-teal">
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-lg bg-teal-soft text-teal-deep">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <ArrowRight className="size-4 text-ink-soft transition-transform group-hover:translate-x-0.5 group-hover:text-teal-deep" aria-hidden />
                  </div>
                  <div className="mt-4">
                    <CardTitle>{ws.title}</CardTitle>
                    <CardText>{ws.detail}</CardText>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
