"use client";

import { useMemo, useState } from "react";
import { Compass, MapPin, Phone, ShieldCheck, Users } from "lucide-react";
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

type TeamState = "deployed" | "standby" | "returning" | "rest";
type Specialty = "Search & Rescue" | "Paramedic & Triage" | "Relief & Logistics" | "Community Volunteers";

type FieldTeam = {
  id: string;
  name: string;
  specialty: Specialty;
  lead: string;
  radioChannel: string;
  membersCount: number;
  sector: string;
  equipment: string[];
  state: TeamState;
};

const initialTeams: FieldTeam[] = [
  { id: "SMP-TM-01", name: "SAR Boat & Swiftwater Unit 2", specialty: "Search & Rescue", lead: "R. Deshmukh (Sample)", radioChannel: "CH-04 · Sample", membersCount: 8, sector: "Sector N1 · North River Ward (Sample)", equipment: ["2 inflatable boats", "Throw bags & PFDs", "Thermal floodlights"], state: "deployed" },
  { id: "SMP-TM-02", name: "Mobile Paramedic Van Alpha", specialty: "Paramedic & Triage", lead: "Dr. N. Siddiqui (Sample)", radioChannel: "CH-02 · Sample", membersCount: 5, sector: "Sector E3 · Ward 6 Shelter (Sample)", equipment: [" Portable oxygen", "Trauma & suture kits", "Cold-chain box"], state: "deployed" },
  { id: "SMP-TM-03", name: "NGO Water & Ration Convoy Crew", specialty: "Relief & Logistics", lead: "K. Menon (Sample)", radioChannel: "CH-07 · Sample", membersCount: 12, sector: "Sector S4 · Transit Depot (Sample)", equipment: ["5,000L water bladder", "400 dry ration packs", "Tarpaulins"], state: "standby" },
  { id: "SMP-TM-04", name: "Civic Shelter Volunteer Group B", specialty: "Community Volunteers", lead: "P. Verma (Sample)", radioChannel: "CH-09 · Sample", membersCount: 16, sector: "Sector N1 · Civic High School (Sample)", equipment: ["Registration ledgers", "Bedding kits", "Megaphones"], state: "standby" },
  { id: "SMP-TM-05", name: "Urban Structural Clearance Squad 1", specialty: "Search & Rescue", lead: "S. Kulkarni (Sample)", radioChannel: "CH-04 · Sample", membersCount: 10, sector: "Sector C2 · Central Depot (Sample)", equipment: ["Hydraulic spreaders", "Chainsaws", "Shoring timber"], state: "returning" },
];

const stateTone: Record<TeamState, "amber" | "teal" | "neutral" | "navy"> = {
  deployed: "amber",
  standby: "teal",
  returning: "navy",
  rest: "neutral",
};

const stateLabel: Record<TeamState, string> = {
  deployed: "Deployed",
  standby: "Standby ready",
  returning: "Returning",
  rest: "Rest rotation",
};

export function ResponseTeamsView() {
  const toast = useToast();
  const [teams, setTeams] = useState<FieldTeam[]>(initialTeams);
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("all");
  const [stateFilter, setStateFilter] = useState("all");
  const [selected, setSelected] = useState<FieldTeam | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return teams.filter((t) => {
      if (q && !`${t.name} ${t.lead} ${t.sector} ${t.id}`.toLowerCase().includes(q)) return false;
      if (specialty !== "all" && t.specialty !== specialty) return false;
      if (stateFilter !== "all" && t.state !== stateFilter) return false;
      return true;
    });
  }, [teams, search, specialty, stateFilter]);

  function handleStateChange(id: string, next: TeamState) {
    const patch = (t: FieldTeam) => (t.id === id ? { ...t, state: next } : t);
    setTeams((prev) => prev.map(patch));
    setSelected((prev) => (prev ? patch(prev) : null));
    toast(`Sample team marked ${stateLabel[next]}.`, "success");
  }

  const deployedCount = teams.filter((t) => t.state === "deployed").length;
  const standbyCount = teams.filter((t) => t.state === "standby").length;
  const totalPersonnel = teams.reduce((sum, t) => sum + t.membersCount, 0);

  const columns: DataColumn<FieldTeam>[] = [
    { id: "id", header: "Unit ID", className: "font-mono text-xs whitespace-nowrap text-ink-soft", cell: (row) => row.id },
    {
      id: "unit",
      header: "Team & assigned sector",
      cell: (row) => (
        <div className="min-w-[14rem]">
          <p className="font-semibold text-navy">{row.name}</p>
          <p className="mt-0.5 text-xs text-ink-soft">{row.sector}</p>
        </div>
      ),
    },
    {
      id: "specialty",
      header: "Specialty",
      className: "hidden md:table-cell",
      cell: (row) => <Badge tone="neutral" className="text-xs normal-case">{row.specialty}</Badge>,
    },
    {
      id: "headcount",
      header: "Personnel (Sample)",
      className: "font-mono text-xs text-navy",
      cell: (row) => `${row.membersCount} members`,
    },
    {
      id: "state",
      header: "Status",
      cell: (row) => <Badge tone={stateTone[row.state]}>{stateLabel[row.state]}</Badge>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Unified Response"
        title="Field teams & volunteer squads"
        description="Coordinate search-and-rescue units, paramedic vans, NGO crews, and shelter volunteers."
      />

      <SampleDataNotice message="Team rosters, personnel counts, and deployment statuses below are illustrative Sample data (session-editable only). No real rescue assignments are fabricated." />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Deployed units (Sample)" value={deployedCount} hint="Sample data" icon={Compass} tone="amber" />
        <StatCard label="Standby ready (Sample)" value={standbyCount} hint="Sample data" icon={ShieldCheck} tone="teal" />
        <StatCard label="Rostered personnel (Sample)" value={totalPersonnel} hint="Across 5 sample units" icon={Users} tone="navy" />
      </div>

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search teams"
        searchPlaceholder="Search unit name, team lead, or sector..."
        filters={[
          {
            id: "specialty",
            label: "Specialty",
            value: specialty,
            onChange: setSpecialty,
            options: [
              { value: "all", label: "All specialties" },
              { value: "Search & Rescue", label: "Search & Rescue" },
              { value: "Paramedic & Triage", label: "Paramedic & Triage" },
              { value: "Relief & Logistics", label: "Relief & Logistics" },
              { value: "Community Volunteers", label: "Community Volunteers" },
            ],
          },
          {
            id: "state",
            label: "Readiness",
            value: stateFilter,
            onChange: setStateFilter,
            options: [
              { value: "all", label: "All statuses" },
              { value: "deployed", label: "Deployed" },
              { value: "standby", label: "Standby ready" },
              { value: "returning", label: "Returning" },
              { value: "rest", label: "Rest rotation" },
            ],
          },
        ]}
        onReset={() => {
          setSearch("");
          setSpecialty("all");
          setStateFilter("all");
        }}
      />

      <DataTable
        caption={`Field team roster (${filtered.length} Sample data units) — click a row to view equipment and shift status`}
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
        title={selected?.name ?? "Team detail"}
        badges={
          selected ? (
            <>
              <Badge tone="amber" className="text-xs">Sample data</Badge>
              <Badge tone={stateTone[selected.state]}>{stateLabel[selected.state]}</Badge>
            </>
          ) : null
        }
        footer={<div className="flex justify-end"><Button variant="outline" size="sm" onClick={() => setSelected(null)}>Close</Button></div>}
      >
        {selected ? (
          <>
            <div className="space-y-2 rounded-xl border border-line bg-ivory/75 p-4 text-sm">
              <p className="flex items-center gap-2 text-navy"><MapPin className="size-4 text-teal-deep" aria-hidden />{selected.sector}</p>
              <p className="flex items-center gap-2 text-ink-soft"><Users className="size-4 text-teal-deep" aria-hidden />Lead: {selected.lead} · {selected.membersCount} members (Sample)</p>
              <p className="flex items-center gap-2 font-mono text-xs text-ink-soft"><Phone className="size-4 text-teal-deep" aria-hidden />Comms: {selected.radioChannel}</p>
            </div>
            <div>
              <h3 className="font-mono text-xs tracking-wide text-navy">STAGED EQUIPMENT (SAMPLE DATA)</h3>
              <ul className="mt-2 space-y-1.5 rounded-xl border border-line bg-paper p-4 text-sm text-navy">
                {selected.equipment.map((eq) => (
                  <li key={eq} className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-teal" aria-hidden />
                    {eq}
                  </li>
                ))}
              </ul>
            </div>
            <Select label="Update session deployment status (Sample)" value={selected.state} onChange={(e) => handleStateChange(selected.id, e.target.value as TeamState)}>
              <option value="deployed">Deployed</option>
              <option value="standby">Standby ready</option>
              <option value="returning">Returning</option>
              <option value="rest">Rest rotation</option>
            </Select>
          </>
        ) : null}
      </DetailPanel>
    </div>
  );
}
