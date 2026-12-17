"use client";

import { useMemo, useState } from "react";
import { Activity, HeartPulse, MapPin, Zap } from "lucide-react";
import { DataTable, type DataColumn } from "@/components/shared/data-table";
import { DetailPanel } from "@/components/shared/detail-panel";
import { PageHeader } from "@/components/shared/page-header";
import { SampleDataNotice } from "@/components/shared/sample-data-notice";
import { SearchFilterBar } from "@/components/shared/search-filter-bar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/forms";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

type IntakeState = "accepting" | "priority" | "diverting";
type FacilityTier = "District Hospital" | "Trauma & Surgical" | "Community Triage";

type HospitalRecord = {
  id: string;
  name: string;
  tier: FacilityTier;
  sector: string;
  bedsUsed: number;
  bedsTotal: number;
  icuUsed: number;
  icuTotal: number;
  ambulancesReady: number;
  oxygenReservePct: number;
  intake: IntakeState;
  specialties: string[];
};

const initialHospitals: HospitalRecord[] = [
  { id: "SMP-HSP-01", name: "District Civil General Hospital", tier: "District Hospital", sector: "Sector C2 · Central Hub (Sample)", bedsUsed: 68, bedsTotal: 90, icuUsed: 11, icuTotal: 14, ambulancesReady: 4, oxygenReservePct: 88, intake: "accepting", specialties: ["Emergency trauma", "General surgery", "Paediatrics", "Dialysis"] },
  { id: "SMP-HSP-02", name: "Riverbank Trauma & Surgical Institute", tier: "Trauma & Surgical", sector: "Sector N1 · North River (Sample)", bedsUsed: 56, bedsTotal: 60, icuUsed: 11, icuTotal: 12, ambulancesReady: 2, oxygenReservePct: 79, intake: "priority", specialties: ["Orthopaedic trauma", "Burns unit", "Critical care ICU"] },
  { id: "SMP-HSP-03", name: "East Basin Maternity & Civic Hospital", tier: "District Hospital", sector: "Sector E3 · Ring Road (Sample)", bedsUsed: 20, bedsTotal: 40, icuUsed: 3, icuTotal: 6, ambulancesReady: 2, oxygenReservePct: 92, intake: "accepting", specialties: ["Maternal & neonatal", "Internal medicine", "Outpatient triage"] },
  { id: "SMP-HSP-04", name: "Ward 6 Mobile Field Triage Clinic", tier: "Community Triage", sector: "Sector E3 · Shelter Annex (Sample)", bedsUsed: 8, bedsTotal: 20, icuUsed: 0, icuTotal: 0, ambulancesReady: 1, oxygenReservePct: 74, intake: "accepting", specialties: ["First aid & stabilisation", "ORS & hydration", "Chronic med refills"] },
];

const intakeTone: Record<IntakeState, "teal" | "amber" | "alert"> = { accepting: "teal", priority: "amber", diverting: "alert" };
const intakeLabel: Record<IntakeState, string> = { accepting: "Accepting", priority: "Priority only", diverting: "Diverting" };

function CapacityBar({ label, used, total }: { label: string; used: number; total: number }) {
  const pct = total === 0 ? 0 : Math.min(100, Math.round((used / total) * 100));
  const free = Math.max(0, total - used);
  const bar = pct >= 90 ? "bg-alert" : pct >= 75 ? "bg-amber" : "bg-teal";
  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
        <span className="font-medium text-navy">{label}</span>
        <span className="font-mono text-ink-soft">
          {total === 0 ? "N/A · Sample data" : `${used}/${total} (${free} free · Sample data)`}
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-mist">
        <div className={cn("h-full rounded-full transition-all", bar)} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function ResponseMedicalView() {
  const toast = useToast();
  const [hospitals, setHospitals] = useState<HospitalRecord[]>(initialHospitals);
  const [search, setSearch] = useState("");
  const [tier, setTier] = useState("all");
  const [intake, setIntake] = useState("all");
  const [selected, setSelected] = useState<HospitalRecord | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return hospitals.filter((h) => {
      if (q && !`${h.name} ${h.sector} ${h.specialties.join(" ")} ${h.id}`.toLowerCase().includes(q)) return false;
      if (tier !== "all" && h.tier !== tier) return false;
      if (intake !== "all" && h.intake !== intake) return false;
      return true;
    });
  }, [hospitals, search, tier, intake]);

  const totals = useMemo(
    () =>
      hospitals.reduce(
        (a, h) => ({
          bedsUsed: a.bedsUsed + h.bedsUsed,
          bedsTotal: a.bedsTotal + h.bedsTotal,
          icuUsed: a.icuUsed + h.icuUsed,
          icuTotal: a.icuTotal + h.icuTotal,
          amb: a.amb + h.ambulancesReady,
        }),
        { bedsUsed: 0, bedsTotal: 0, icuUsed: 0, icuTotal: 0, amb: 0 },
      ),
    [hospitals],
  );

  function updateIntake(id: string, next: IntakeState) {
    const patch = (h: HospitalRecord) => (h.id === id ? { ...h, intake: next } : h);
    setHospitals((prev) => prev.map(patch));
    setSelected((prev) => (prev ? patch(prev) : null));
    toast(`Sample facility intake updated to ${intakeLabel[next]}.`, "success");
  }

  const columns: DataColumn<HospitalRecord>[] = [
    {
      id: "facility",
      header: "Hospital / triage facility",
      cell: (row) => (
        <div className="min-w-[13rem]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[11px] text-ink-soft">{row.id}</span>
            <Badge tone="neutral" className="text-[11px] normal-case">{row.tier}</Badge>
          </div>
          <p className="mt-1 font-semibold text-navy">{row.name}</p>
          <p className="text-xs text-ink-soft">{row.sector}</p>
        </div>
      ),
    },
    {
      id: "beds",
      header: "Bed occupancy (Sample data)",
      className: "min-w-[13rem]",
      cell: (row) => <CapacityBar label={`${row.bedsTotal - row.bedsUsed} beds available`} used={row.bedsUsed} total={row.bedsTotal} />,
    },
    {
      id: "icu",
      header: "ICU (Sample data)",
      className: "hidden min-w-[10rem] md:table-cell",
      cell: (row) =>
        row.icuTotal > 0 ? (
          <CapacityBar label={`${row.icuTotal - row.icuUsed} ICU free`} used={row.icuUsed} total={row.icuTotal} />
        ) : (
          <span className="font-mono text-xs text-ink-soft">Stabilisation only (Sample)</span>
        ),
    },
    {
      id: "oxygen",
      header: "O₂ & Amb (Sample)",
      className: "hidden font-mono text-xs text-navy lg:table-cell",
      cell: (row) => (
        <div>
          <p>O₂ {row.oxygenReservePct}% (Sample)</p>
          <p className="text-ink-soft">{row.ambulancesReady} amb ready (Sample)</p>
        </div>
      ),
    },
    { id: "intake", header: "Intake", cell: (row) => <Badge tone={intakeTone[row.intake]}>{intakeLabel[row.intake]}</Badge> },
  ];

  const meters = [
    { title: "Acute & trauma beds", icon: HeartPulse, iconTone: "text-teal-deep", headline: `${totals.bedsTotal - totals.bedsUsed} free`, sub: `of ${totals.bedsTotal} (Sample)`, barLabel: "Regional bed load", used: totals.bedsUsed, total: totals.bedsTotal },
    { title: "Critical care / ICU", icon: Activity, iconTone: "text-amber-deep", headline: `${totals.icuTotal - totals.icuUsed} free`, sub: `of ${totals.icuTotal} (Sample)`, barLabel: "Regional ICU load", used: totals.icuUsed, total: totals.icuTotal },
    { title: "Standby ambulances & O₂", icon: Zap, iconTone: "text-teal-deep", headline: `${totals.amb} units`, sub: "standby ready (Sample)", barLabel: "Avg oxygen reserve (Sample)", used: 83, total: 100 },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Unified Response · Medical Support"
        title="Hospital directory & bed capacity"
        description="Monitor acute bed occupancy, critical care readiness, oxygen reserves, and ambulance availability."
      />

      <SampleDataNotice message="Every bed count, ICU figure, oxygen reserve percentage, and ambulance number on this page is illustrative Sample data. Never treat these figures as live hospital telemetry." />

      <div className="grid gap-4 lg:grid-cols-3">
        {meters.map((m) => {
          const Icon = m.icon;
          return (
            <Card key={m.title} className="space-y-3 p-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-navy">
                  <Icon className={cn("size-4", m.iconTone)} aria-hidden />
                  {m.title}
                </span>
                <Badge tone="amber" className="text-xs">Sample data</Badge>
              </div>
              <p className="font-display text-2xl font-semibold text-navy">
                {m.headline} <span className="text-sm font-normal text-ink-soft">{m.sub}</span>
              </p>
              <CapacityBar label={m.barLabel} used={m.used} total={m.total} />
            </Card>
          );
        })}
      </div>

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search medical facilities"
        searchPlaceholder="Search hospital, specialty, or sector..."
        filters={[
          {
            id: "tier",
            label: "Facility tier",
            value: tier,
            onChange: setTier,
            options: [
              { value: "all", label: "All facility tiers" },
              { value: "District Hospital", label: "District Hospital" },
              { value: "Trauma & Surgical", label: "Trauma & Surgical" },
              { value: "Community Triage", label: "Community Triage" },
            ],
          },
          {
            id: "intake",
            label: "Intake status",
            value: intake,
            onChange: setIntake,
            options: [
              { value: "all", label: "All intake states" },
              { value: "accepting", label: "Accepting" },
              { value: "priority", label: "Priority only" },
              { value: "diverting", label: "Diverting" },
            ],
          },
        ]}
        onReset={() => {
          setSearch("");
          setTier("all");
          setIntake("all");
        }}
      />

      <DataTable
        caption={`Medical & hospital directory (${filtered.length} Sample data facilities) — click any facility to inspect ward capacities`}
        columns={columns}
        rows={filtered}
        getRowKey={(row) => row.id}
        selectedKey={selected?.id}
        onSelectRow={setSelected}
      />

      <DetailPanel
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        eyebrow={selected ? `${selected.id} · SAMPLE DATA` : undefined}
        title={selected?.name ?? "Hospital detail"}
        badges={selected ? <><Badge tone="amber" className="text-xs">Sample data</Badge><Badge tone={intakeTone[selected.intake]}>{intakeLabel[selected.intake]}</Badge></> : null}
        footer={<div className="flex justify-end"><Button variant="outline" size="sm" onClick={() => setSelected(null)}>Close</Button></div>}
      >
        {selected ? (
          <>
            <div className="space-y-1.5 rounded-xl border border-line bg-ivory/75 p-4 text-sm">
              <p className="flex items-center gap-2 text-navy"><MapPin className="size-4 text-teal-deep" aria-hidden />{selected.sector}</p>
              <p className="pl-6 text-xs text-ink-soft">{selected.tier} · {selected.ambulancesReady} standby ambulances (Sample data)</p>
            </div>
            <div className="space-y-4 rounded-xl border border-line bg-paper p-4">
              <p className="font-mono text-xs tracking-wide text-navy">CAPACITY BREAKDOWN (SAMPLE DATA)</p>
              <CapacityBar label="General & acute beds" used={selected.bedsUsed} total={selected.bedsTotal} />
              <CapacityBar label="Critical care / ICU beds" used={selected.icuUsed} total={selected.icuTotal} />
              <CapacityBar label="Medical oxygen reserve" used={selected.oxygenReservePct} total={100} />
            </div>
            <div>
              <p className="font-mono text-xs tracking-wide text-navy">CLINICAL SPECIALTIES (SAMPLE)</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {selected.specialties.map((sp) => <span key={sp} className="rounded-md bg-ivory-deep px-2.5 py-1 text-xs text-navy">{sp}</span>)}
              </div>
            </div>
            <Select label="Session ambulance intake status (Sample)" value={selected.intake} onChange={(e) => updateIntake(selected.id, e.target.value as IntakeState)}>
              <option value="accepting">Accepting all ambulances</option>
              <option value="priority">Priority / critical trauma only</option>
              <option value="diverting">Diverting non-critical intake</option>
            </Select>
          </>
        ) : null}
      </DetailPanel>
    </div>
  );
}
