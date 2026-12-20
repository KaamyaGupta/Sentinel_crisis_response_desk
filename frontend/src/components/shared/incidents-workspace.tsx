"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Activity, AlertTriangle, CheckCircle2, ClipboardList, Plus, RefreshCw } from "lucide-react";
import { DataTable, type DataColumn } from "@/components/shared/data-table";
import { IncidentDetailDrawer } from "@/components/shared/incident-detail-drawer";
import { IncidentReportModal } from "@/components/shared/incident-report-modal";
import { PageHeader } from "@/components/shared/page-header";
import { SearchFilterBar } from "@/components/shared/search-filter-bar";
import { StatCard } from "@/components/shared/stat-card";
import { SeverityBadge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ErrorState, LoadingState } from "@/components/ui/states";
import { ApiError, fetchIncidents } from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import { cn, formatDateTime } from "@/lib/utils";
import type { Incident, Severity } from "@/types";

const severityWeight: Record<Severity, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
};

export function sortIncidents(list: Incident[], sort: string) {
  const copy = [...list];
  if (sort === "newest") {
    return copy.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
  return copy.sort((a, b) => {
    const aDone = a.status === "resolved" || a.status === "closed" ? 1 : 0;
    const bDone = b.status === "resolved" || b.status === "closed" ? 1 : 0;
    if (aDone !== bDone) return aDone - bDone;
    const sev = (severityWeight[b.severity] ?? 0) - (severityWeight[a.severity] ?? 0);
    if (sev !== 0) return sev;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

export function IncidentsWorkspace({
  mode = "response",
}: {
  mode?: "response" | "command";
}) {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("priority");
  const [selected, setSelected] = useState<Incident | null>(null);
  const [reportOpen, setReportOpen] = useState(false);

  const loadIncidents = useCallback(async () => {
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
          : "Could not reach incident-service on port 3002. Confirm incident-service is running.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadIncidents();
  }, [loadIncidents]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const matched = incidents.filter((inc) => {
      if (q) {
        const hay = `${inc.title} ${inc.description} ${inc.location} ${inc.reporterName} ${inc._id}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (severity !== "all" && inc.severity !== severity) return false;
      if (status === "active") return inc.status === "reported" || inc.status === "in-progress";
      if (status === "done") return inc.status === "resolved" || inc.status === "closed";
      if (status !== "all" && inc.status !== status) return false;
      return true;
    });
    return sortIncidents(matched, sort);
  }, [incidents, search, severity, status, sort]);

  const activeCount = incidents.filter((i) => i.status === "reported" || i.status === "in-progress").length;
  const highCount = incidents.filter(
    (i) => (i.severity === "critical" || i.severity === "high") && i.status !== "resolved" && i.status !== "closed",
  ).length;
  const resolvedCount = incidents.filter((i) => i.status === "resolved" || i.status === "closed").length;

  const columns: DataColumn<Incident>[] = [
    {
      id: "ref",
      header: "Ref",
      className: "font-mono text-xs whitespace-nowrap text-ink-soft",
      cell: (row) => `#${row._id.slice(-6).toUpperCase()}`,
    },
    {
      id: "incident",
      header: "Incident & location",
      cell: (row) => (
        <div className="min-w-[14rem]">
          <p className="font-semibold text-navy">{row.title}</p>
          <p className="mt-0.5 text-xs text-ink-soft">{row.location}</p>
        </div>
      ),
    },
    {
      id: "severity",
      header: "Severity",
      cell: (row) => <SeverityBadge severity={row.severity} />,
    },
    {
      id: "status",
      header: "Status",
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      id: "reporter",
      header: "Reporter",
      className: "hidden text-xs text-ink-soft md:table-cell",
      cell: (row) => row.reporterName || "Unknown",
    },
    {
      id: "reportedAt",
      header: "Logged",
      className: "hidden font-mono text-xs whitespace-nowrap text-ink-soft lg:table-cell",
      cell: (row) => formatDateTime(row.createdAt),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={mode === "command" ? "Government Command" : "Unified Response"}
        title={mode === "command" ? "Central incident command queue" : "Incident triage & coordination"}
        description="Select any row to inspect full details, adjust triaged severity, or update operational status."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={loadIncidents}>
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
        <StatCard label="Total incidents" value={loading ? "…" : incidents.length} hint="Live API records" icon={ClipboardList} tone="navy" />
        <StatCard label="Active queue" value={loading ? "…" : activeCount} hint="Reported & in progress" icon={Activity} tone="amber" />
        <StatCard label="Open high / critical" value={loading ? "…" : highCount} hint="Priority triage" icon={AlertTriangle} tone="alert" />
        <StatCard label="Resolved & closed" value={loading ? "…" : resolvedCount} hint="Completed response" icon={CheckCircle2} tone="teal" />
      </div>

      {mode === "command" ? (
        <div className="surface flex flex-wrap items-center gap-2 p-3" aria-label="Central command presets">
          <span className="px-2 font-mono text-xs text-ink-soft">CENTRAL VIEWS:</span>
          {[
            { label: "All district records", sev: "all", st: "all" },
            { label: "Escalated critical", sev: "critical", st: "active" },
            { label: "Awaiting triage", sev: "all", st: "reported" },
            { label: "Active field response", sev: "all", st: "in-progress" },
            { label: "Contained & closed", sev: "all", st: "done" },
          ].map((preset) => {
            const active = severity === preset.sev && status === preset.st;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => { setSeverity(preset.sev); setStatus(preset.st); }}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                  active ? "bg-navy text-ivory" : "bg-ivory-deep text-navy hover:bg-mist",
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      ) : null}

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search incidents"
        searchPlaceholder="Search title, location, reporter, or ID..."
        filters={[
          { id: "severity", label: "Severity", value: severity, onChange: setSeverity, options: [{ value: "all", label: "All severities" }, { value: "critical", label: "Critical" }, { value: "high", label: "High" }, { value: "medium", label: "Medium" }, { value: "low", label: "Low" }] },
          { id: "status", label: "Status", value: status, onChange: setStatus, options: [{ value: "all", label: "All statuses" }, { value: "active", label: "Active open" }, { value: "done", label: "Resolved & closed" }, { value: "reported", label: "Reported" }, { value: "in-progress", label: "In progress" }, { value: "resolved", label: "Resolved" }, { value: "closed", label: "Closed" }] },
          { id: "sort", label: "Sort order", value: sort, onChange: setSort, options: [{ value: "priority", label: "Priority first" }, { value: "newest", label: "Newest first" }] },
        ]}
        onReset={() => { setSearch(""); setSeverity("all"); setStatus("all"); }}
      />

      {loading ? (
        <LoadingState label="Loading live incidents" />
      ) : error ? (
        <ErrorState
          title="Could not load incidents"
          message={error}
          action={
            <Button variant="outline" size="sm" onClick={loadIncidents}>
              Try again
            </Button>
          }
        />
      ) : (
        <DataTable
          caption={`Showing ${filtered.length} of ${incidents.length} live incident records — click a row to open detail drawer`}
          columns={columns}
          rows={filtered}
          getRowKey={(row) => row._id}
          selectedKey={selected?._id}
          onSelectRow={setSelected}
          emptyTitle={incidents.length === 0 ? "No incidents in the queue" : "No incidents match current filters"}
          emptyMessage={
            incidents.length === 0
              ? "The live incident board is clear. Log a new incident report when an emergency arises."
              : "Reset or broaden your search and status filters to view matching records."
          }
          emptyAction={
            incidents.length === 0 ? (
              <Button size="sm" onClick={() => setReportOpen(true)}>
                <Plus className="size-4" aria-hidden />
                Log first incident
              </Button>
            ) : undefined
          }
        />
      )}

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
