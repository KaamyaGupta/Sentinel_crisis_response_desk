"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Activity, Database, History, RefreshCw, ShieldCheck, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { SearchFilterBar } from "@/components/shared/search-filter-bar";
import { StatCard } from "@/components/shared/stat-card";
import { Button } from "@/components/ui/button";
import { Card, CardText, CardTitle } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { ErrorState, LoadingState } from "@/components/ui/states";
import { Timeline } from "@/components/ui/timeline";
import { useToast } from "@/components/ui/toast";
import { ApiError, fetchIncidents } from "@/lib/api";
import { ACTIVITY_LOG_KEY, getValidToken } from "@/lib/auth";
import { formatDateTime } from "@/lib/utils";
import type { Incident } from "@/types";

type EventCategory = "reported" | "status" | "session";

type ActivityEvent = {
  key: string;
  category: EventCategory;
  title: string;
  detail: string;
  time: string;
  ts: number;
};

type SessionLogEntry = {
  type?: string;
  title?: string;
  extra?: string;
  timestamp?: string;
};

export function CommandActivityView() {
  const toast = useToast();
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [sessionLogs, setSessionLogs] = useState<SessionLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [clearOpen, setClearOpen] = useState(false);

  const readLocalLog = useCallback(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(ACTIVITY_LOG_KEY) || "[]");
      setSessionLogs(Array.isArray(raw) ? raw : []);
    } catch {
      setSessionLogs([]);
    }
  }, []);

  const loadActivity = useCallback(async () => {
    readLocalLog();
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
  }, [readLocalLog]);

  useEffect(() => {
    loadActivity();
  }, [loadActivity]);

  const allEvents = useMemo<ActivityEvent[]>(() => {
    const events: ActivityEvent[] = [];

    incidents.forEach((inc) => {
      const createdTs = new Date(inc.createdAt).getTime() || 0;
      events.push({
        key: `inc-create-${inc._id}`,
        category: "reported",
        title: `[Live API] Incident logged — ${inc.title}`,
        detail: `${inc.location} · ${inc.severity} severity · Reporter: ${inc.reporterName || "Unknown"}`,
        time: formatDateTime(inc.createdAt),
        ts: createdTs,
      });

      const updatedTs = new Date(inc.updatedAt).getTime() || 0;
      if (inc.status !== "reported" || Math.abs(updatedTs - createdTs) > 1500) {
        events.push({
          key: `inc-update-${inc._id}-${inc.updatedAt}`,
          category: "status",
          title: `[Live API] Status directive: ${inc.status.replace("-", " ")} — ${inc.title}`,
          detail: `Ref #${inc._id.slice(-6).toUpperCase()} · ${inc.location}`,
          time: formatDateTime(inc.updatedAt),
          ts: updatedTs || createdTs + 1,
        });
      }
    });

    sessionLogs.forEach((entry, idx) => {
      if (!entry.title || !entry.timestamp) return;
      const ts = new Date(entry.timestamp).getTime() || 0;
      events.push({
        key: `sess-${idx}-${entry.timestamp}`,
        category: "session",
        title: `[Local operator log] ${entry.title} (${entry.type ?? "action"})`,
        detail: entry.extra ? `Session detail: ${entry.extra}` : "Recorded in browser session log",
        time: formatDateTime(entry.timestamp),
        ts,
      });
    });

    return events.sort((a, b) => b.ts - a.ts);
  }, [incidents, sessionLogs]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allEvents.filter((ev) => {
      if (q && !`${ev.title} ${ev.detail}`.toLowerCase().includes(q)) return false;
      if (category !== "all" && ev.category !== category) return false;
      return true;
    });
  }, [allEvents, search, category]);

  const liveEventCount = allEvents.filter((e) => e.category !== "session").length;
  const sessionEventCount = allEvents.filter((e) => e.category === "session").length;

  function clearSessionHistory() {
    try {
      localStorage.removeItem(ACTIVITY_LOG_KEY);
    } catch {
      // Ignore storage error.
    }
    setSessionLogs([]);
    setClearOpen(false);
    toast("Cleared local browser operator log.", "info");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Government Command · Audit Trail"
        title="Command activity timeline"
        description="Chronological record combining live incident database timestamps with operator session actions."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={loadActivity}>
              <RefreshCw className="size-4" aria-hidden />
              Refresh
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={sessionLogs.length === 0}
              onClick={() => setClearOpen(true)}
            >
              <Trash2 className="size-4" aria-hidden />
              Clear local log
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total timeline events" value={loading ? "…" : allEvents.length} hint="Chronological stream" icon={Activity} tone="navy" />
        <StatCard label="Live database milestones" value={loading ? "…" : liveEventCount} hint="From Incident Service" icon={Database} tone="teal" />
        <StatCard label="Local session actions" value={sessionEventCount} hint="Stored in this browser" icon={History} tone="amber" />
      </div>

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search activity log"
        searchPlaceholder="Search incident title, location, reporter, or status..."
        filters={[
          {
            id: "category",
            label: "Event source",
            value: category,
            onChange: setCategory,
            options: [
              { value: "all", label: "All activity sources" },
              { value: "reported", label: "Live incident intake" },
              { value: "status", label: "Live status & triage updates" },
              { value: "session", label: "Local operator log" },
            ],
          },
        ]}
        onReset={() => {
          setSearch("");
          setCategory("all");
        }}
      />

      {loading ? (
        <LoadingState label="Compiling chronological command timeline" />
      ) : error ? (
        <ErrorState title="Could not load live incident timestamps" message={error} action={<Button variant="outline" size="sm" onClick={loadActivity}>Retry</Button>} />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="p-6 lg:col-span-8">
            <div className="mb-5 flex items-center justify-between border-b border-line pb-3">
              <CardTitle>Chronological command stream ({filtered.length})</CardTitle>
              <span className="font-mono text-xs text-ink-soft">Newest first</span>
            </div>
            <Timeline items={filtered.slice(0, 30).map(({ title, detail, time }) => ({ title, detail, time }))} />
          </Card>

          <aside className="space-y-4 lg:col-span-4">
            <Card className="space-y-3 p-5">
              <div className="flex items-center gap-2 text-navy">
                <ShieldCheck className="size-5 text-teal-deep" aria-hidden />
                <CardTitle>Audit source transparency</CardTitle>
              </div>
              <CardText>
                Entries tagged <strong>[Live API]</strong> are derived directly from verified <code>createdAt</code> and <code>updatedAt</code> timestamps in MongoDB Atlas.
              </CardText>
              <CardText>
                Entries tagged <strong>[Local operator log]</strong> reflect actions performed in this browser under <code>disaster_activity_log</code> (matching the legacy frontend convention).
              </CardText>
            </Card>
          </aside>
        </div>
      )}

      <Modal
        open={clearOpen}
        title="Clear local operator log?"
        description="Removes browser-stored session log entries only. Verified incident records in the backend database are never affected."
        onClose={() => setClearOpen(false)}
      >
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setClearOpen(false)}>Cancel</Button>
          <Button variant="danger" onClick={clearSessionHistory}>Clear local log</Button>
        </div>
      </Modal>
    </div>
  );
}
