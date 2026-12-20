"use client";

import { useMemo, useState } from "react";
import { Building2, Globe, MapPin, Phone, Users } from "lucide-react";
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

type OrgStatus = "active" | "staging" | "on-call";
type OrgType = "Civic & Municipal" | "Medical & Health NGO" | "Relief & Shelter NGO" | "Volunteer Network";

type OrganisationRecord = {
  id: string;
  name: string;
  type: OrgType;
  liaison: string;
  deskContact: string;
  sectors: string;
  personnelPledged: number;
  capabilities: string[];
  status: OrgStatus;
};

const initialOrgs: OrganisationRecord[] = [
  { id: "SMP-ORG-01", name: "District Disaster Management Authority (DDMA)", type: "Civic & Municipal", liaison: "A. Chatterjee (Sample)", deskContact: "Control Desk Ext 104 · Sample", sectors: "All Sectors A1–D4 (Sample)", personnelPledged: 45, capabilities: ["Emergency control room", "Public shelter activation", "Inter-departmental clearances"], status: "active" },
  { id: "SMP-ORG-02", name: "Community Health & Trauma Relief Foundation", type: "Medical & Health NGO", liaison: "Dr. M. Thomas (Sample)", deskContact: "Medical Desk Ext 218 · Sample", sectors: "Sector E3 & Sector N1 (Sample)", personnelPledged: 22, capabilities: ["Mobile triage clinics", "Maternal & child care", "Essential medicine packs"], status: "active" },
  { id: "SMP-ORG-03", name: "AnnaSeva Community Kitchen Collective", type: "Relief & Shelter NGO", liaison: "H. Kaur (Sample)", deskContact: "Logistics Desk Ext 309 · Sample", sectors: "Sector N1 & Sector S4 (Sample)", personnelPledged: 38, capabilities: ["Hot meal preparation", "Potable water distribution", "Infant nutrition kits"], status: "active" },
  { id: "SMP-ORG-04", name: "Riverine Youth & Radio Volunteer Corps", type: "Volunteer Network", liaison: "V. Iyer (Sample)", deskContact: "VHF Relay Desk · Sample", sectors: "Sector N1 & Sector C2 (Sample)", personnelPledged: 30, capabilities: ["Amateur radio fallback", "Shelter registration", "Door-to-door elderly checks"], status: "staging" },
  { id: "SMP-ORG-05", name: "Regional Engineering & Utility Taskforce", type: "Civic & Municipal", liaison: "S. Bhatia (Sample)", deskContact: "Works Desk Ext 142 · Sample", sectors: "Corridor Ring Road (Sample)", personnelPledged: 26, capabilities: ["Debris & tree clearance", "Pump & generator deployment", "Culvert inspection"], status: "on-call" },
];

const statusTone: Record<OrgStatus, "teal" | "amber" | "neutral"> = { active: "teal", staging: "amber", "on-call": "neutral" };
const statusLabel: Record<OrgStatus, string> = { active: "Active in field", staging: "Staging", "on-call": "On call" };

export function ResponseOrganisationsView({ mode = "response" }: { mode?: "response" | "command" }) {
  const toast = useToast();
  const [orgs, setOrgs] = useState<OrganisationRecord[]>(initialOrgs);
  const [search, setSearch] = useState("");
  const [orgType, setOrgType] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState<OrganisationRecord | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orgs.filter((o) => {
      if (q && !`${o.name} ${o.liaison} ${o.sectors} ${o.capabilities.join(" ")}`.toLowerCase().includes(q)) return false;
      if (orgType !== "all" && o.type !== orgType) return false;
      if (statusFilter !== "all" && o.status !== statusFilter) return false;
      return true;
    });
  }, [orgs, search, orgType, statusFilter]);

  function updateStatus(id: string, next: OrgStatus) {
    const patch = (o: OrganisationRecord) => (o.id === id ? { ...o, status: next } : o);
    setOrgs((prev) => prev.map(patch));
    setSelected((prev) => (prev ? patch(prev) : null));
    toast(`Sample agency status set to ${statusLabel[next]}.`, "success");
  }

  const activeOrgs = orgs.filter((o) => o.status === "active").length;
  const totalPledged = orgs.reduce((sum, o) => sum + o.personnelPledged, 0);

  const columns: DataColumn<OrganisationRecord>[] = [
    { id: "id", header: "Code", className: "font-mono text-xs whitespace-nowrap text-ink-soft", cell: (r) => r.id },
    {
      id: "org",
      header: "Organisation & coverage",
      cell: (r) => (
        <div className="min-w-[14rem]">
          <p className="font-semibold text-navy">{r.name}</p>
          <p className="mt-0.5 text-xs text-ink-soft">{r.sectors}</p>
        </div>
      ),
    },
    {
      id: "type",
      header: "Category",
      className: "hidden md:table-cell",
      cell: (r) => <Badge tone="neutral" className="text-xs normal-case">{r.type}</Badge>,
    },
    {
      id: "pledged",
      header: "Pledged (Sample)",
      className: "font-mono text-xs text-navy",
      cell: (r) => `${r.personnelPledged} staff`,
    },
    { id: "status", header: "Status", cell: (r) => <Badge tone={statusTone[r.status]}>{statusLabel[r.status]}</Badge> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={mode === "command" ? "Government Command" : "Unified Response"}
        title={mode === "command" ? "Inter-agency & NGO coordination" : "Partner organisations & NGOs"}
        description="Civic authorities, medical relief agencies, community kitchens, and volunteer networks."
      />

      <SampleDataNotice message="Partner agency listings, liaison names, and personnel figures below are illustrative Sample data demonstrating multi-agency coordination." />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Partner agencies (Sample)" value={orgs.length} hint="Sample data" icon={Building2} tone="navy" />
        <StatCard label="Active in field (Sample)" value={activeOrgs} hint="Sample data" icon={Globe} tone="teal" />
        <StatCard label="Pledged personnel (Sample)" value={totalPledged} hint="Across sample partners" icon={Users} tone="amber" />
      </div>

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search organisations"
        searchPlaceholder="Search agency name, liaison, capability, or sector..."
        filters={[
          {
            id: "type",
            label: "Agency type",
            value: orgType,
            onChange: setOrgType,
            options: [
              { value: "all", label: "All agency types" },
              { value: "Civic & Municipal", label: "Civic & Municipal" },
              { value: "Medical & Health NGO", label: "Medical & Health NGO" },
              { value: "Relief & Shelter NGO", label: "Relief & Shelter NGO" },
              { value: "Volunteer Network", label: "Volunteer Network" },
            ],
          },
          {
            id: "status",
            label: "Coordination state",
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              { value: "all", label: "All states" },
              { value: "active", label: "Active in field" },
              { value: "staging", label: "Staging" },
              { value: "on-call", label: "On call" },
            ],
          },
        ]}
        onReset={() => {
          setSearch("");
          setOrgType("all");
          setStatusFilter("all");
        }}
      />

      <DataTable
        caption={`Partner directory (${filtered.length} Sample data agencies) — click a row to inspect capabilities and liaison details`}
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
        title={selected?.name ?? "Organisation detail"}
        badges={selected ? <><Badge tone="amber" className="text-xs">Sample data</Badge><Badge tone={statusTone[selected.status]}>{statusLabel[selected.status]}</Badge></> : null}
        footer={<div className="flex justify-end"><Button variant="outline" size="sm" onClick={() => setSelected(null)}>Close</Button></div>}
      >
        {selected ? (
          <>
            <div className="space-y-2 rounded-xl border border-line bg-ivory/75 p-4 text-sm">
              <p className="flex items-center gap-2 text-navy"><MapPin className="size-4 text-teal-deep" aria-hidden />{selected.sectors}</p>
              <p className="flex items-center gap-2 text-ink-soft"><Users className="size-4 text-teal-deep" aria-hidden />Liaison: {selected.liaison} · {selected.personnelPledged} staff (Sample)</p>
              <p className="flex items-center gap-2 font-mono text-xs text-ink-soft"><Phone className="size-4 text-teal-deep" aria-hidden />{selected.deskContact}</p>
            </div>
            <div>
              <h3 className="font-mono text-xs tracking-wide text-navy">DECLARED CAPABILITIES (SAMPLE DATA)</h3>
              <ul className="mt-2 space-y-1.5 rounded-xl border border-line bg-paper p-4 text-sm text-navy">
                {selected.capabilities.map((cap) => (
                  <li key={cap} className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-teal" aria-hidden />
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
            <Select label="Session coordination status (Sample)" value={selected.status} onChange={(e) => updateStatus(selected.id, e.target.value as OrgStatus)}>
              <option value="active">Active in field</option>
              <option value="staging">Staging</option>
              <option value="on-call">On call</option>
            </Select>
          </>
        ) : null}
      </DetailPanel>
    </div>
  );
}
