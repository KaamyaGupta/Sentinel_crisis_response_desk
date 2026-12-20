"use client";

import { useEffect, useState } from "react";
import { Check, ClipboardCopy, FileText } from "lucide-react";
import { DataTable, type DataColumn } from "@/components/shared/data-table";
import { DetailPanel } from "@/components/shared/detail-panel";
import { PageHeader } from "@/components/shared/page-header";
import { SampleDataNotice } from "@/components/shared/sample-data-notice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/toast";
import { fetchIncidents } from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import { formatDateTime } from "@/lib/utils";
import type { Incident } from "@/types";

type RecoveryReport = {
  id: string;
  title: string;
  published: string;
  sector: string;
  summary: string;
  highlights: string[];
};

const sampleUpdates: RecoveryReport[] = [
  { id: "SMP-RCV-01", title: "Week 1 Community Recovery & Water Restoration Bulletin", published: "Sample · Day 4", sector: "District-wide", summary: "Sample update · Clean piped water returned to 6 of 7 wards; mobile document replacement camps served 180+ families without queue delays.", highlights: ["Water quality clearance posted at ward noticeboards", "Primary school structural checks 80% complete", "Zero fees required at any official repair grant desk"] },
  { id: "SMP-RCV-02", title: "North River & East Basin Housing Repair Survey Summary", published: "Sample · Day 3", sector: "Wards 2 & 6", summary: "Sample update · Field teams completed 88% of household visits in Ward 2 and opened walk-in verification desks for minor plaster and drainage grants.", highlights: ["142 homes surveyed in Ward 2", "First batch of repair assistance slips issued"] },
  { id: "SMP-RCV-03", title: "Transit, School Routes & Clinic Reopening Note", published: "Sample · Day 2", sector: "Central & South", summary: "Sample update · Ring Road bridge reopened for buses and supply vans; East Basin maternity clinic resumed full outpatient hours.", highlights: ["94% mobile network coverage restored", "Outpatient clinic stocked with routine chronic medicines"] },
];

export function RecoveryReportsView() {
  const toast = useToast();
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [liveLoaded, setLiveLoaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selected, setSelected] = useState<RecoveryReport | null>(null);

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

  const total = incidents.length;
  const resolved = incidents.filter((i) => i.status === "resolved" || i.status === "closed").length;
  const pct = total === 0 ? 0 : Math.round((resolved / total) * 100);

  async function copyCommunityUpdate() {
    const text = [
      `[COMMUNITY RECOVERY UPDATE — ${formatDateTime(new Date())}]`,
      `Incidents transitioned out of active response (Live API): ${resolved} of ${total} (${pct}%)`,
      `For repair grants & document camps, visit your local ward recovery desk.`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast("Community update copied to clipboard.", "success");
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      toast("Clipboard unavailable.", "error");
    }
  }

  const columns: DataColumn<RecoveryReport>[] = [
    { id: "id", header: "Bulletin", className: "font-mono text-xs whitespace-nowrap text-ink-soft", cell: (r) => r.id },
    {
      id: "title",
      header: "Community update & sector",
      cell: (r) => (
        <div className="min-w-[14rem]">
          <p className="font-semibold text-navy">{r.title}</p>
          <p className="mt-0.5 text-xs text-ink-soft">{r.sector}</p>
        </div>
      ),
    },
    { id: "published", header: "Published (Sample)", className: "font-mono text-xs text-ink-soft", cell: (r) => r.published },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Recovery Workspace"
        title="Transparent recovery reports"
        description="Plain-language community bulletins showing how neighbourhoods are reopening and where support is reaching families."
      />

      <Card className="space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FileText className="size-5 text-teal-deep" aria-hidden />
            <div>
              <CardTitle>Cases transitioned out of emergency phase (Live API)</CardTitle>
              <p className="text-xs text-ink-soft">Computed from GET /api/incidents</p>
            </div>
          </div>
          <Button variant="secondary" size="sm" onClick={copyCommunityUpdate} disabled={!liveLoaded}>
            {copied ? <Check className="size-4" aria-hidden /> : <ClipboardCopy className="size-4" aria-hidden />}
            {copied ? "Copied update" : "Copy community update"}
          </Button>
        </div>

        <div className="space-y-2 rounded-xl border border-line bg-ivory/75 p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-navy">Resolved &amp; closed incident share</span>
            <span className="font-mono text-xs font-semibold text-teal-deep">
              {liveLoaded ? `${resolved} of ${total} (${pct}%)` : "—"}
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-mist">
            <div className="h-full rounded-full bg-teal transition-all" style={{ width: `${liveLoaded ? pct : 0}%` }} />
          </div>
        </div>
      </Card>

      <SampleDataNotice message="The published community recovery bulletins below are illustrative Sample data templates." />

      <DataTable
        caption={`Community recovery bulletins (${sampleUpdates.length} Sample data reports) — click a row to read highlights`}
        columns={columns}
        rows={sampleUpdates}
        getRowKey={(r) => r.id}
        selectedKey={selected?.id}
        onSelectRow={setSelected}
      />

      <DetailPanel
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        eyebrow={selected ? `${selected.id} · SAMPLE DATA` : undefined}
        title={selected?.title ?? "Bulletin detail"}
        badges={selected ? <><Badge tone="amber" className="text-xs">Sample data</Badge><Badge tone="teal">{selected.sector}</Badge></> : null}
        footer={<div className="flex justify-end"><Button variant="outline" size="sm" onClick={() => setSelected(null)}>Close</Button></div>}
      >
        {selected ? (
          <>
            <p className="font-mono text-xs text-ink-soft">{selected.published} · {selected.sector}</p>
            <p className="rounded-xl border border-line bg-paper p-4 text-sm leading-relaxed text-ink">{selected.summary}</p>
            <div>
              <h3 className="font-mono text-xs tracking-wide text-navy">KEY HIGHLIGHTS (SAMPLE)</h3>
              <ul className="mt-2 space-y-1.5 rounded-xl border border-line bg-ivory/65 p-4 text-sm text-navy">
                {selected.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden />
                    <span>{h}</span>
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
