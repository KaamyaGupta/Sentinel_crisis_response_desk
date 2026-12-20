"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, ClipboardCopy, FileText } from "lucide-react";
import { DataTable, type DataColumn } from "@/components/shared/data-table";
import { DetailPanel } from "@/components/shared/detail-panel";
import { PageHeader } from "@/components/shared/page-header";
import { SampleDataNotice } from "@/components/shared/sample-data-notice";
import { SearchFilterBar } from "@/components/shared/search-filter-bar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/toast";
import { fetchIncidents } from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import { formatDateTime } from "@/lib/utils";
import type { Incident } from "@/types";

type BriefingType = "Shift Handoff" | "Sector SitRep" | "Medical & Relief";

type SampleReport = {
  id: string;
  title: string;
  type: BriefingType;
  author: string;
  period: string;
  summary: string;
  priorities: string[];
};

const sampleReports: SampleReport[] = [
  { id: "SMP-REP-401", title: "Evening Shift Handoff — North River & East Basin", type: "Shift Handoff", author: "Duty Coordinator Desk A (Sample)", period: "Sample · Shift 14:00–22:00", summary: "Illustrative handoff · Water-level monitoring maintained along Sector N1; standby shelter intake verified at Civic High School.", priorities: ["Maintain culvert watch along Sector N1", "Confirm overnight generator fuel at Ward 6 Hall", "Reconcile morning dry-ration dispatch queue"] },
  { id: "SMP-REP-402", title: "Medical Triage & Cold-Chain Readiness Summary", type: "Medical & Relief", author: "Medical Liaison Desk (Sample)", period: "Sample · Daily 18:00 Brief", summary: "Illustrative brief · Mobile triage post stocked with ORS and routine chronic medication refills; ambulance corridors clear.", priorities: ["Keep Trauma Institute on priority-only ambulance intake", "Replenish chlorine & ORS cartons at District Health Store"] },
  { id: "SMP-REP-403", title: "Transit Corridor & Utility Access Assessment", type: "Sector SitRep", author: "Civic Works Liaison (Sample)", period: "Sample · Morning Inspection", summary: "Illustrative brief · Ring Road overpass open to heavy relief lorries; secondary underpass diversion active during peak rain.", priorities: ["Keep signage marshals posted at Ghat Road KM 4–9", "Stage standby pump unit at Central Depot"] },
];

export function ResponseReportsView({ mode = "response" }: { mode?: "response" | "command" }) {
  const toast = useToast();
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [liveLoaded, setLiveLoaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [search, setSearch] = useState("");
  const [reportType, setReportType] = useState("all");
  const [selected, setSelected] = useState<SampleReport | null>(null);

  useEffect(() => {
    const token = getValidToken();
    if (!token) return;
    fetchIncidents(token)
      .then((res) => {
        setIncidents(res.incidents ?? []);
        setLiveLoaded(true);
      })
      .catch(() => setLiveLoaded(false));
  }, []);

  const liveStats = useMemo(() => {
    const total = incidents.length;
    const open = incidents.filter((i) => i.status === "reported" || i.status === "in-progress").length;
    const highOpen = incidents.filter(
      (i) => (i.severity === "critical" || i.severity === "high") && (i.status === "reported" || i.status === "in-progress"),
    ).length;
    const done = incidents.filter((i) => i.status === "resolved" || i.status === "closed").length;
    return { total, open, highOpen, done };
  }, [incidents]);

  async function copyLiveBrief() {
    const brief = [
      `[${mode === "command" ? "COMMAND" : "RESPONSE"} LIVE INCIDENT SITREP — ${formatDateTime(new Date())}]`,
      `Total logged incidents (Live API): ${liveStats.total}`,
      `Active open (Reported + In progress): ${liveStats.open}`,
      `Open High / Critical priority: ${liveStats.highOpen}`,
      `Resolved & Closed: ${liveStats.done}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      toast("Live incident SitRep summary copied to clipboard.", "success");
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      toast("Clipboard unavailable in this browser context.", "error");
    }
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sampleReports.filter((r) => {
      if (q && !`${r.title} ${r.summary} ${r.author} ${r.id}`.toLowerCase().includes(q)) return false;
      if (reportType !== "all" && r.type !== reportType) return false;
      return true;
    });
  }, [search, reportType]);

  const columns: DataColumn<SampleReport>[] = [
    { id: "id", header: "Report ID", className: "font-mono text-xs whitespace-nowrap text-ink-soft", cell: (r) => r.id },
    {
      id: "title",
      header: "Briefing title & author",
      cell: (r) => (
        <div className="min-w-[14rem]">
          <p className="font-semibold text-navy">{r.title}</p>
          <p className="mt-0.5 text-xs text-ink-soft">{r.author}</p>
        </div>
      ),
    },
    { id: "type", header: "Type", cell: (r) => <Badge tone="neutral" className="text-xs normal-case">{r.type}</Badge> },
    { id: "period", header: "Window (Sample)", className: "hidden font-mono text-xs text-ink-soft md:table-cell", cell: (r) => r.period },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={mode === "command" ? "Government Command" : "Unified Response"}
        title={mode === "command" ? "Executive command briefings & SitReps" : "Field situation reports & handoffs"}
        description="Generate a live incident count summary or review structured shift handoff templates."
      />

      <Card className="space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FileText className="size-5 text-teal-deep" aria-hidden />
            <div>
              <CardTitle>Live incident snapshot (from Incident Service)</CardTitle>
              <p className="text-xs text-ink-soft">Real counts computed from GET /api/incidents</p>
            </div>
          </div>
          <Button variant="secondary" size="sm" onClick={copyLiveBrief} disabled={!liveLoaded}>
            {copied ? <Check className="size-4" aria-hidden /> : <ClipboardCopy className="size-4" aria-hidden />}
            {copied ? "Copied SitRep" : "Copy live SitRep brief"}
          </Button>
        </div>

        <dl className="grid grid-cols-2 gap-3 rounded-xl border border-line bg-ivory/70 p-4 sm:grid-cols-4">
          <div>
            <dt className="font-mono text-xs text-ink-soft">TOTAL LOGGED</dt>
            <dd className="mt-1 font-display text-2xl font-semibold text-navy">{liveLoaded ? liveStats.total : "—"}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-ink-soft">ACTIVE OPEN</dt>
            <dd className="mt-1 font-display text-2xl font-semibold text-amber-deep">{liveLoaded ? liveStats.open : "—"}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-ink-soft">HIGH / CRITICAL</dt>
            <dd className="mt-1 font-display text-2xl font-semibold text-alert-deep">{liveLoaded ? liveStats.highOpen : "—"}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-ink-soft">RESOLVED / CLOSED</dt>
            <dd className="mt-1 font-display text-2xl font-semibold text-teal-deep">{liveLoaded ? liveStats.done : "—"}</dd>
          </div>
        </dl>
      </Card>

      <SampleDataNotice message="The written shift handoff briefings below are illustrative Sample data templates (only the live incident counter snapshot above comes from the backend API)." />

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search briefings"
        searchPlaceholder="Search briefing title, author, or summary..."
        filters={[
          {
            id: "type",
            label: "Briefing type",
            value: reportType,
            onChange: setReportType,
            options: [
              { value: "all", label: "All briefing types" },
              { value: "Shift Handoff", label: "Shift Handoff" },
              { value: "Sector SitRep", label: "Sector SitRep" },
              { value: "Medical & Relief", label: "Medical & Relief" },
            ],
          },
        ]}
        onReset={() => {
          setSearch("");
          setReportType("all");
        }}
      />

      <DataTable
        caption={`Situation briefing archive (${filtered.length} Sample data templates) — click a row to read full shift notes`}
        columns={columns}
        rows={filtered}
        getRowKey={(r) => r.id}
        selectedKey={selected?.id}
        onSelectRow={setSelected}
      />

      <DetailPanel
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        eyebrow={selected ? `${selected.id} · SAMPLE DATA` : undefined}
        title={selected?.title ?? "Briefing detail"}
        badges={selected ? <><Badge tone="amber" className="text-xs">Sample data</Badge><Badge tone="neutral">{selected.type}</Badge></> : null}
        footer={<div className="flex justify-end"><Button variant="outline" size="sm" onClick={() => setSelected(null)}>Close</Button></div>}
      >
        {selected ? (
          <>
            <div className="space-y-1 rounded-xl border border-line bg-ivory/75 p-4 text-sm">
              <p className="font-medium text-navy">{selected.author}</p>
              <p className="font-mono text-xs text-ink-soft">{selected.period}</p>
            </div>
            <p className="rounded-xl border border-line bg-paper p-4 text-sm leading-relaxed text-ink">{selected.summary}</p>
            <div>
              <h3 className="font-mono text-xs tracking-wide text-navy">NEXT-SHIFT PRIORITIES (SAMPLE)</h3>
              <ul className="mt-2 space-y-1.5 rounded-xl border border-line bg-ivory/60 p-4 text-sm text-navy">
                {selected.priorities.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : null}
      </DetailPanel>
    </div>
  );
}
