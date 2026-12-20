"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  MapPin,
  Plus,
  RefreshCw,
  SlidersHorizontal,
  User,
} from "lucide-react";
import { IncidentDetailDrawer } from "@/components/shared/incident-detail-drawer";
import { IncidentReportModal, rowActivityLog } from "@/components/shared/incident-report-modal";
import { sortIncidents } from "@/components/shared/incidents-workspace";
import { PageHeader } from "@/components/shared/page-header";
import { SampleDataNotice } from "@/components/shared/sample-data-notice";
import { StatCard } from "@/components/shared/stat-card";
import { Badge, SeverityBadge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Select } from "@/components/ui/forms";
import { ErrorState, LoadingState } from "@/components/ui/states";
import { useToast } from "@/components/ui/toast";
import { ApiError, fetchIncidents, updateIncident } from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import { cn, formatDateTime } from "@/lib/utils";
import type { Incident, IncidentStatus } from "@/types";

const sectorPosture = [
  { code: "SEC-N1", name: "North River District", readiness: 76, note: "Embankment watch & shelter standby (Sample)" },
  { code: "SEC-C2", name: "Central Civic Hub", readiness: 91, note: "Control room & trauma intake clear (Sample)" },
  { code: "SEC-E3", name: "East Lowland Basin", readiness: 68, note: "Drainage pumping & ration staging (Sample)" },
  { code: "SEC-S4", name: "South Transit Corridor", readiness: 86, note: "Heavy relief convoy route open (Sample)" },
];

const commandLinks = [
  { label: "Regional map", href: "/command/map" },
  { label: "Strategic reserves", href: "/command/resources" },
  { label: "Agency roster", href: "/command/organisations" },
  { label: "Activity log", href: "/command/activity" },
];

const queueTabs = [
  { id: "open", label: "Active open" },
  { id: "priority", label: "High & Critical" },
  { id: "all", label: "All records" },
] as const;

export function CommandDashboardView() {
  const toast = useToast();
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [queueFilter, setQueueFilter] = useState<"all" | "priority" | "open">("open");
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [drawerIncident, setDrawerIncident] = useState<Incident | null>(null);
  const [reportOpen, setReportOpen] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const loadIncidents = useCallback(async () => {
    const token = getValidToken();
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetchIncidents(token);
      setIncidents(res.incidents ?? []);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not reach incident-service on port 3002.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadIncidents();
  }, [loadIncidents]);

  const queue = useMemo(() => {
    const base = incidents.filter((inc) => {
      if (queueFilter === "open") return inc.status === "reported" || inc.status === "in-progress";
      if (queueFilter === "priority") return inc.severity === "critical" || inc.severity === "high";
      return true;
    });
    return sortIncidents(base, "priority");
  }, [incidents, queueFilter]);

  const focused = useMemo(
    () => queue.find((i) => i._id === focusedId) ?? incidents.find((i) => i._id === focusedId) ?? queue[0] ?? incidents[0] ?? null,
    [focusedId, incidents, queue],
  );

  async function handleQuickStatus(nextStatus: IncidentStatus) {
    if (!focused) return;
    const token = getValidToken();
    if (!token) return;
    setUpdatingStatus(true);
    try {
      const res = await updateIncident(focused._id, { status: nextStatus }, token);
      setIncidents((prev) => prev.map((item) => (item._id === res.incident._id ? res.incident : item)));
      rowActivityLog(nextStatus === "resolved" || nextStatus === "closed" ? "resolved" : "updated", res.incident.title, nextStatus);
      toast(`Incident marked ${nextStatus.replace("-", " ")}.`, "success");
    } catch (err) {
      toast(err instanceof ApiError ? err.message : "Failed to update status.", "error");
    } finally {
      setUpdatingStatus(false);
    }
  }

  const openCount = incidents.filter((i) => i.status === "reported" || i.status === "in-progress").length;
  const escalatedCount = incidents.filter(
    (i) => (i.severity === "critical" || i.severity === "high") && (i.status === "reported" || i.status === "in-progress"),
  ).length;
  const resolvedCount = incidents.filter((i) => i.status === "resolved" || i.status === "closed").length;
  const containmentPct = incidents.length === 0 ? "0%" : `${Math.round((resolvedCount / incidents.length) * 100)}%`;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Government Command Centre"
        title="District command & oversight"
        description="Executive situation view uniting the live incident queue, regional readiness, and contextual case review."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={loadIncidents}><RefreshCw className="size-4" aria-hidden />Refresh</Button>
            <Button size="sm" onClick={() => setReportOpen(true)}><Plus className="size-4" aria-hidden />Log incident</Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Logged incidents" value={loading ? "…" : incidents.length} hint="Live API total" icon={ClipboardList} tone="navy" />
        <StatCard label="Escalated high / critical" value={loading ? "…" : escalatedCount} hint="Open priority cases" icon={AlertTriangle} tone="alert" />
        <StatCard label="Active response queue" value={loading ? "…" : openCount} hint="Reported & in progress" icon={Activity} tone="amber" />
        <StatCard label="Containment rate" value={loading ? "…" : containmentPct} hint={`${resolvedCount} resolved / closed`} icon={CheckCircle2} tone="teal" />
      </div>

      {loading ? (
        <LoadingState label="Loading command situation board" />
      ) : error ? (
        <ErrorState title="Command incident feed offline" message={error} action={<Button variant="outline" size="sm" onClick={loadIncidents}>Retry</Button>} />
      ) : (
        <div className="grid gap-6 xl:grid-cols-12">
          <Card className="flex flex-col space-y-4 p-5 xl:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Incident queue ({queue.length})</CardTitle>
              <Link href="/command/incidents" className="inline-flex items-center gap-1 text-xs font-medium text-teal-deep hover:underline">
                Full table <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Queue filter">
              {queueTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={queueFilter === tab.id}
                  onClick={() => setQueueFilter(tab.id)}
                  className={cn("rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors", queueFilter === tab.id ? "bg-navy text-ivory" : "bg-ivory-deep text-navy hover:bg-mist")}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {queue.length === 0 ? (
              <p className="rounded-xl border border-line bg-ivory/65 p-4 text-sm text-ink-soft">No incidents in this queue view. Switch filter tabs or log a new report.</p>
            ) : (
              <ul className="max-h-[26rem] space-y-2 overflow-y-auto pr-1">
                {queue.map((item) => {
                  const selected = focused?._id === item._id;
                  return (
                    <li key={item._id}>
                      <button
                        type="button"
                        onClick={() => setFocusedId(item._id)}
                        className={cn("w-full rounded-xl border p-3.5 text-left transition-colors", selected ? "border-navy bg-ivory ring-1 ring-navy/15" : "border-line bg-paper hover:bg-ivory/60")}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-ink-soft">#{item._id.slice(-6).toUpperCase()}</span>
                          <SeverityBadge severity={item.severity} />
                        </div>
                        <p className="mt-1.5 truncate text-sm font-semibold text-navy">{item.title}</p>
                        <p className="mt-0.5 truncate text-xs text-ink-soft">{item.location}</p>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>

          <Card className="space-y-5 p-5 xl:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle>District sector posture</CardTitle>
                <p className="text-xs text-ink-soft">Illustrative regional readiness bars</p>
              </div>
              <Badge tone="amber" className="text-xs">Sample data</Badge>
            </div>

            <div className="space-y-3.5">
              {sectorPosture.map((sec) => (
                <div key={sec.code} className="space-y-1.5 rounded-xl border border-line bg-ivory/65 p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-navy">{sec.name}</span>
                    <span className="font-mono text-ink-soft">{sec.readiness}% (Sample)</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-mist">
                    <div className={cn("h-full rounded-full", sec.readiness < 75 ? "bg-amber" : "bg-teal")} style={{ width: `${sec.readiness}%` }} />
                  </div>
                  <p className="text-xs text-ink-soft">{sec.code} · {sec.note}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-line pt-4">
              {commandLinks.map((item) => (
                <Link key={item.href} href={item.href} className="flex items-center justify-between rounded-lg border border-line bg-paper px-3 py-2 text-xs font-medium text-navy hover:border-teal">
                  <span>{item.label}</span>
                  <ArrowRight className="size-3.5 text-teal-deep" aria-hidden />
                </Link>
              ))}
            </div>
          </Card>

          <Card className="flex flex-col justify-between space-y-4 p-5 xl:col-span-4">
            {focused ? (
              <>
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                    <span className="font-mono text-xs text-teal-deep">INSPECTOR · #{focused._id.slice(-6).toUpperCase()}</span>
                    <div className="flex items-center gap-1.5"><SeverityBadge severity={focused.severity} /><StatusBadge status={focused.status} /></div>
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-navy">{focused.title}</h2>
                    <div className="mt-2 space-y-1 text-xs text-ink-soft">
                      <p className="flex items-center gap-1.5 text-navy"><MapPin className="size-3.5 text-teal-deep" aria-hidden />{focused.location}</p>
                      <p className="flex items-center gap-1.5"><User className="size-3.5 text-teal-deep" aria-hidden />Reporter: {focused.reporterName || "Unknown"}</p>
                      <p className="flex items-center gap-1.5 font-mono"><Clock className="size-3.5 text-teal-deep" aria-hidden />{formatDateTime(focused.createdAt)}</p>
                    </div>
                  </div>
                  <p className="rounded-xl border border-line bg-ivory/70 p-3.5 text-sm leading-relaxed text-ink">{focused.description}</p>
                </div>

                <div className="space-y-3 border-t border-line pt-4">
                  <Select label="Command status directive" value={focused.status} disabled={updatingStatus} onChange={(e) => handleQuickStatus(e.target.value as IncidentStatus)}>
                    <option value="reported">Reported</option>
                    <option value="in-progress">In progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                  </Select>
                  <Button variant="outline" size="sm" className="w-full" onClick={() => setDrawerIncident(focused)}>
                    <SlidersHorizontal className="size-4" aria-hidden />Open full triage &amp; severity drawer
                  </Button>
                </div>
              </>
            ) : (
              <div className="py-8 text-sm text-ink-soft">No incident selected. Log an incident to inspect details in this command panel.</div>
            )}
          </Card>
        </div>
      )}

      <SampleDataNotice message="Incident counts, queue entries, and status directives above are live from the incident service. Only the middle District Sector Posture card uses illustrative Sample data." />

      <IncidentReportModal open={reportOpen} onClose={() => setReportOpen(false)} onCreated={(c) => { setIncidents((prev) => [c, ...prev]); setFocusedId(c._id); }} />
      <IncidentDetailDrawer
        incident={drawerIncident}
        onClose={() => setDrawerIncident(null)}
        onUpdated={(u) => { setIncidents((prev) => prev.map((i) => (i._id === u._id ? u : i))); setDrawerIncident(u); }}
        onDeleted={(id) => { setIncidents((prev) => prev.filter((i) => i._id !== id)); setDrawerIncident(null); }}
      />
    </div>
  );
}
