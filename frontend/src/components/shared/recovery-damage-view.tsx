"use client";

import { useMemo, useState } from "react";
import { Building2, ClipboardCheck, Home, MapPin } from "lucide-react";
import { DataTable, type DataColumn } from "@/components/shared/data-table";
import { DetailPanel } from "@/components/shared/detail-panel";
import { PageHeader } from "@/components/shared/page-header";
import { SampleDataNotice } from "@/components/shared/sample-data-notice";
import { SearchFilterBar } from "@/components/shared/search-filter-bar";
import { StatCard } from "@/components/shared/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/forms";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

type SurveyStage = "in-survey" | "verified" | "rebuilding";
type SectorDomain = "Housing" | "Schools & Childcare" | "Roads & Bridges" | "Water & Clinics";

type AssessmentRecord = {
  id: string;
  ward: string;
  domain: SectorDomain;
  title: string;
  progressPct: number;
  householdsOrSites: string;
  stage: SurveyStage;
  findings: string;
};

const initialSurveys: AssessmentRecord[] = [
  { id: "SMP-DMG-01", ward: "Ward 2 · North River (Sample)", domain: "Housing", title: "Ground-floor damp & minor wall repair survey", progressPct: 88, householdsOrSites: "142 homes surveyed (Sample)", stage: "verified", findings: "Sample survey · Most structures remain sound; 34 families eligible for plaster and floor-drainage repair grants." },
  { id: "SMP-DMG-02", ward: "Ward 6 · East Basin (Sample)", domain: "Schools & Childcare", title: "Primary school & anganwadi safety check", progressPct: 100, householdsOrSites: "6 buildings inspected (Sample)", stage: "rebuilding", findings: "Sample survey · Electrical boards dried and boundary wall repairs scheduled before classes resume Monday." },
  { id: "SMP-DMG-03", ward: "Sector N1 · Embankment Lane (Sample)", domain: "Roads & Bridges", title: "Culvert washout & lane resurfacing survey", progressPct: 55, householdsOrSites: "3.2 km stretch (Sample)", stage: "in-survey", findings: "Sample survey · Engineering crew measuring gravel base requirements so school buses can pass safely." },
  { id: "SMP-DMG-04", ward: "Ward 4 · Central Hub (Sample)", domain: "Water & Clinics", title: "Community handpump & clinic roof check", progressPct: 92, householdsOrSites: "11 water points (Sample)", stage: "verified", findings: "Sample survey · 9 handpumps chlorinated and active; 2 awaiting replacement seals." },
];

const stageTone: Record<SurveyStage, "amber" | "teal" | "navy"> = { "in-survey": "amber", verified: "teal", rebuilding: "navy" };
const stageLabel: Record<SurveyStage, string> = { "in-survey": "In survey", verified: "Verified", rebuilding: "In rebuilding" };

export function RecoveryDamageView() {
  const toast = useToast();
  const [records, setRecords] = useState<AssessmentRecord[]>(initialSurveys);
  const [search, setSearch] = useState("");
  const [domain, setDomain] = useState("all");
  const [stage, setStage] = useState("all");
  const [selected, setSelected] = useState<AssessmentRecord | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return records.filter((r) => {
      if (q && !`${r.title} ${r.ward} ${r.findings} ${r.id}`.toLowerCase().includes(q)) return false;
      if (domain !== "all" && r.domain !== domain) return false;
      if (stage !== "all" && r.stage !== stage) return false;
      return true;
    });
  }, [records, search, domain, stage]);

  function updateStage(id: string, next: SurveyStage) {
    const patch = (r: AssessmentRecord) => (r.id === id ? { ...r, stage: next } : r);
    setRecords((prev) => prev.map(patch));
    setSelected((prev) => (prev ? patch(prev) : null));
    toast(`Sample assessment moved to ${stageLabel[next]}.`, "success");
  }

  const verifiedCount = records.filter((r) => r.stage === "verified" || r.stage === "rebuilding").length;
  const avgPct = Math.round(records.reduce((s, r) => s + r.progressPct, 0) / records.length);

  const columns: DataColumn<AssessmentRecord>[] = [
    { id: "id", header: "Survey ID", className: "font-mono text-xs whitespace-nowrap text-ink-soft", cell: (r) => r.id },
    {
      id: "survey",
      header: "Neighbourhood & scope",
      cell: (r) => (
        <div className="min-w-[14rem]">
          <p className="font-semibold text-navy">{r.title}</p>
          <p className="mt-0.5 text-xs text-ink-soft">{r.ward} · {r.householdsOrSites}</p>
        </div>
      ),
    },
    { id: "domain", header: "Sector", className: "hidden md:table-cell", cell: (r) => <Badge tone="neutral" className="text-xs normal-case">{r.domain}</Badge> },
    {
      id: "progress",
      header: "Survey completion (Sample)",
      className: "min-w-[10rem]",
      cell: (r) => (
        <div className="space-y-1">
          <div className="flex justify-between font-mono text-xs text-navy">
            <span>{r.progressPct}%</span>
            <span className="text-ink-soft">Sample</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-mist">
            <div className={cn("h-full rounded-full", r.progressPct >= 80 ? "bg-teal" : "bg-amber")} style={{ width: `${r.progressPct}%` }} />
          </div>
        </div>
      ),
    },
    { id: "stage", header: "Stage", cell: (r) => <Badge tone={stageTone[r.stage]}>{stageLabel[r.stage]}</Badge> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Recovery Workspace"
        title="Neighbourhood damage assessment"
        description="Careful, ward-by-ward field surveys so repair grants and rebuilding crews reach every affected street."
      />

      <SampleDataNotice message="Survey completion percentages, household counts, and assessment findings below are illustrative Sample data (session-editable only)." />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Active sector surveys (Sample)" value={records.length} hint="Sample data" icon={ClipboardCheck} tone="navy" />
        <StatCard label="Verified for rebuilding (Sample)" value={verifiedCount} hint="Ready for grants / crews" icon={Home} tone="teal" />
        <StatCard label="Overall survey progress (Sample)" value={`${avgPct}%`} hint="Across 4 sample sectors" icon={Building2} tone="amber" />
      </div>

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search surveys"
        searchPlaceholder="Search ward, street, or sector..."
        filters={[
          {
            id: "domain",
            label: "Sector",
            value: domain,
            onChange: setDomain,
            options: [
              { value: "all", label: "All sectors" },
              { value: "Housing", label: "Housing" },
              { value: "Schools & Childcare", label: "Schools & Childcare" },
              { value: "Roads & Bridges", label: "Roads & Bridges" },
              { value: "Water & Clinics", label: "Water & Clinics" },
            ],
          },
          {
            id: "stage",
            label: "Stage",
            value: stage,
            onChange: setStage,
            options: [
              { value: "all", label: "All stages" },
              { value: "in-survey", label: "In survey" },
              { value: "verified", label: "Verified" },
              { value: "rebuilding", label: "In rebuilding" },
            ],
          },
        ]}
        onReset={() => {
          setSearch("");
          setDomain("all");
          setStage("all");
        }}
      />

      <DataTable
        caption={`Field damage surveys (${filtered.length} Sample data rows) — click a row to read notes or update session stage`}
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
        title={selected?.title ?? "Survey detail"}
        badges={selected ? <><Badge tone="amber" className="text-xs">Sample data</Badge><Badge tone={stageTone[selected.stage]}>{stageLabel[selected.stage]}</Badge></> : null}
        footer={<div className="flex justify-end"><Button variant="outline" size="sm" onClick={() => setSelected(null)}>Close</Button></div>}
      >
        {selected ? (
          <>
            <div className="space-y-1.5 rounded-xl border border-line bg-ivory/75 p-4 text-sm">
              <p className="flex items-center gap-2 text-navy"><MapPin className="size-4 text-teal-deep" aria-hidden />{selected.ward}</p>
              <p className="pl-6 text-xs text-ink-soft">{selected.domain} · {selected.householdsOrSites}</p>
            </div>
            <p className="rounded-xl border border-line bg-paper p-4 text-sm leading-relaxed text-ink">{selected.findings}</p>
            <Select label="Session survey stage (Sample)" value={selected.stage} onChange={(e) => updateStage(selected.id, e.target.value as SurveyStage)}>
              <option value="in-survey">In survey</option>
              <option value="verified">Verified</option>
              <option value="rebuilding">In rebuilding</option>
            </Select>
          </>
        ) : null}
      </DetailPanel>
    </div>
  );
}
