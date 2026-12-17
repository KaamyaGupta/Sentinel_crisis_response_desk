"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  HeartPulse,
  Map,
  Package,
  Plus,
  RefreshCw,
  Route,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react";
import { IncidentDetailDrawer } from "@/components/shared/incident-detail-drawer";
import { IncidentReportModal } from "@/components/shared/incident-report-modal";
import { sortIncidents } from "@/components/shared/incidents-workspace";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { SeverityBadge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardText, CardTitle } from "@/components/ui/card";
import { ErrorState, LoadingState } from "@/components/ui/states";
import { Timeline } from "@/components/ui/timeline";
import { ApiError, fetchIncidents } from "@/lib/api";
import { ACTIVITY_LOG_KEY, getStoredUser, getValidToken } from "@/lib/auth";
import { formatDateTime } from "@/lib/utils";
import type { Incident } from "@/types";

const workstreams = [
  { title: "Field tasks", detail: "Assign rescue, medical, and supply dispatches.", href: "/response/tasks", icon: Route },
  { title: "Operations map", detail: "Sector grid view and active field layers.", href: "/response/map", icon: Map },
  { title: "Teams & volunteers", detail: "Search-and-rescue squads and shift rosters.", href: "/response/teams", icon: Users },
  { title: "Medical & hospitals", detail: "Hospital directory, triage posts, and beds.", href: "/response/medical", icon: HeartPulse },
  { title: "Relief & resources", detail: "Water, rations, shelter kits, and equipment.", href: "/response/resources", icon: Package },
  { title: "Deliveries & NGOs", detail: "Convoy tracking and partner agencies.", href: "/response/deliveries", icon: Truck },
];

type LogEntry = { type: string; title: string; extra?: string; timestamp: string };

function buildTimeline(incidents: Incident[]) {
  const items: { title: string; detail?: string; time: string; ts: number }[] = [];

  incidents.slice(0, 6).forEach((inc) => {
    const createdTs = new Date(inc.createdAt).getTime() || 0;
    items.push({
      title: `${inc.title} reported`,
      detail: `${inc.location} · ${inc.severity} severity`,
      time: formatDateTime(inc.createdAt),
      ts: createdTs,
    });
    if (inc.status !== "reported") {
      const updatedTs = new Date(inc.updatedAt).getTime() || createdTs + 1;
      items.push({
        title: `Marked ${inc.status.replace("-", " ")}`,
        detail: inc.title,
        time: formatDateTime(inc.updatedAt),
        ts: updatedTs,
      });
    }
  });

  try {
    const raw = JSON.parse(localStorage.getItem(ACTIVITY_LOG_KEY) || "[]") as LogEntry[];
    if (Array.isArray(raw)) {
      raw.slice(0, 6).forEach((entry) => {
        const ts = new Date(entry.timestamp).getTime() || 0;
        items.push({
          title: `${entry.title} (${entry.type})`,
          detail: entry.extra ? `Detail: ${entry.extra}` : undefined,
          time: formatDateTime(entry.timestamp),
          ts,
        });
      });
    }
  } catch {
    // Ignore local log parse failure.
  }

  return items
    .sort((a, b) => b.ts - a.ts)
    .slice(0, 6)
    .map(({ title, detail, time }) => ({ title, detail, time }));
}

export function ResponseDashboardView() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Incident | null>(null);
  const [reportOpen, setReportOpen] = useState(false);
  const [operatorName, setOperatorName] = useState("Coordinator");

  const loadData = useCallback(async () => {
    const user = getStoredUser();
    if (user?.name) setOperatorName(user.name);
    const token = getValidToken();
    if (!token) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetchIncidents(token);
      setIncidents(res.incidents ?? []);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Could not reach incident-service on port 3002.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const active = useMemo(
    () => sortIncidents(incidents.filter((i) => i.status === "reported" || i.status === "in-progress"), "priority"),
    [incidents],
  );
  const highAlerts = incidents.filter(
    (i) => (i.severity === "critical" || i.severity === "high") && i.status !== "resolved" && i.status !== "closed",
  ).length;
  const resolved = incidents.filter((i) => i.status === "resolved" || i.status === "closed").length;
  const rate = incidents.length === 0 ? "0%" : `${Math.round((resolved / incidents.length) * 100)}%`;
  const timelineItems = useMemo(() => buildTimeline(incidents), [incidents]);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={`Unified Response · Operator: ${operatorName}`}
        title="Response operations overview"
        description="One workspace uniting rescue, medical support, hospitals, NGOs, relief supplies, and field teams."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={loadData}>
              <RefreshCw className="size-4" aria-hidden />
              Refresh
            </Button>
            <Button size="sm" onClick={() => setReportOpen(true)}>
              <Plus className="size-4" aria-hidden />
              Log incident
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Active emergencies" value={loading ? "…" : active.length} hint="Reported & in progress" icon={Activity} tone="amber" />
        <StatCard label="Open high / critical" value={loading ? "…" : highAlerts} hint="Immediate triage" icon={AlertTriangle} tone="alert" />
        <StatCard label="Resolved cases" value={loading ? "…" : resolved} hint={`Out of ${incidents.length} total`} icon={CheckCircle2} tone="teal" />
        <StatCard label="Resolution rate" value={loading ? "…" : rate} hint="Closed + resolved share" icon={TrendingUp} tone="navy" />
      </div>

      {loading ? (
        <LoadingState label="Loading live operations overview" />
      ) : error ? (
        <ErrorState
          title="Incident feed unavailable"
          message={error}
          action={
            <Button variant="outline" size="sm" onClick={loadData}>
              Retry connection
            </Button>
          }
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="space-y-4 p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle>Priority incident queue</CardTitle>
                <p className="text-xs text-ink-soft">Click any incident to triage or update status</p>
              </div>
              <Link href="/response/incidents" className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-deep hover:underline">
                Full incident table
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>

            {active.length === 0 ? (
              <div className="rounded-xl border border-line bg-ivory/65 p-6 text-sm text-ink-soft">
                No open emergencies in the queue right now. Use <strong>Log incident</strong> to record a new field report.
              </div>
            ) : (
              <ul className="divide-y divide-line">
                {active.slice(0, 5).map((item) => (
                  <li key={item._id}>
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="flex w-full flex-col justify-between gap-2 rounded-lg px-2 py-3.5 text-left transition-colors hover:bg-ivory/80 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-navy">{item.title}</p>
                        <p className="mt-0.5 text-xs text-ink-soft">
                          {item.location} · <span className="font-mono">{formatDateTime(item.createdAt)}</span>
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <SeverityBadge severity={item.severity} />
                        <StatusBadge status={item.status} />
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className="space-y-4 p-5 sm:p-6 lg:col-span-5">
            <CardTitle>Recent operational activity</CardTitle>
            <Timeline items={timelineItems} />
          </Card>
        </div>
      )}

      <section aria-labelledby="workstreams-heading" className="space-y-4">
        <h2 id="workstreams-heading" className="text-xl font-semibold text-navy">
          Unified response workstreams
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {workstreams.map((ws) => {
            const Icon = ws.icon;
            return (
              <Link key={ws.href} href={ws.href} className="group block">
                <Card className="h-full p-5 transition-colors group-hover:border-teal">
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-lg bg-ivory-deep text-navy">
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

      <IncidentReportModal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        onCreated={(created) => setIncidents((prev) => [created, ...prev])}
      />

      <IncidentDetailDrawer
        incident={selected}
        onClose={() => setSelected(null)}
        onUpdated={(updated) => {
          setIncidents((prev) => prev.map((item) => (item._id === updated._id ? updated : item)));
          setSelected(updated);
        }}
        onDeleted={(id) => {
          setIncidents((prev) => prev.filter((item) => item._id !== id));
          setSelected(null);
        }}
      />
    </div>
  );
}
