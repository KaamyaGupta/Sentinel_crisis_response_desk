"use client";

import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Clock, PackageCheck, Plus, Truck } from "lucide-react";
import { DataTable, type DataColumn } from "@/components/shared/data-table";
import { DetailPanel } from "@/components/shared/detail-panel";
import { PageHeader } from "@/components/shared/page-header";
import { SampleDataNotice } from "@/components/shared/sample-data-notice";
import { SearchFilterBar } from "@/components/shared/search-filter-bar";
import { StatCard } from "@/components/shared/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/forms";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";

type DeliveryStage = "scheduled" | "loading" | "in-transit" | "delivered";

type DeliveryRecord = {
  id: string;
  origin: string;
  destination: string;
  cargo: string;
  vehicle: string;
  eta: string;
  stage: DeliveryStage;
};

const initialDeliveries: DeliveryRecord[] = [
  { id: "SMP-DLV-301", origin: "Central Civic Depot (Sample)", destination: "Civic High School Shelter · N1 (Sample)", cargo: "160 drinking water cans (20L) + 120 blankets", vehicle: "Convoy Truck C-04 · Sample", eta: "Sample · ~20 mins", stage: "in-transit" },
  { id: "SMP-DLV-302", origin: "District Health Store (Sample)", destination: "Ward 6 Triage Annex · E3 (Sample)", cargo: "45 ORS cartons + first-aid trauma packs", vehicle: "Medical Van M-02 · Sample", eta: "Sample · ~35 mins", stage: "in-transit" },
  { id: "SMP-DLV-303", origin: "South Transit Warehouse (Sample)", destination: "East Basin Relief Hall · E3 (Sample)", cargo: "150 family 72h dry ration kits", vehicle: "Heavy Lorry L-09 · Sample", eta: "Sample · Departing 16:30", stage: "loading" },
  { id: "SMP-DLV-304", origin: "Municipal Engineering Yard (Sample)", destination: "North River Pump Point · N1 (Sample)", cargo: "2 portable 5kVA generators + fuel drums", vehicle: "Utility Flatbed U-01 · Sample", eta: "Sample · Handoff signed", stage: "delivered" },
];

const stageTone: Record<DeliveryStage, "neutral" | "amber" | "navy" | "teal"> = {
  scheduled: "neutral",
  loading: "amber",
  "in-transit": "navy",
  delivered: "teal",
};

const stageLabel: Record<DeliveryStage, string> = {
  scheduled: "Scheduled",
  loading: "Loading",
  "in-transit": "In transit",
  delivered: "Delivered",
};

export function ResponseDeliveriesView() {
  const toast = useToast();
  const [deliveries, setDeliveries] = useState<DeliveryRecord[]>(initialDeliveries);
  const [search, setSearch] = useState("");
  const [stage, setStage] = useState("all");
  const [selected, setSelected] = useState<DeliveryRecord | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [cargo, setCargo] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return deliveries.filter((d) => {
      if (q && !`${d.origin} ${d.destination} ${d.cargo} ${d.vehicle} ${d.id}`.toLowerCase().includes(q)) return false;
      if (stage !== "all" && d.stage !== stage) return false;
      return true;
    });
  }, [deliveries, search, stage]);

  function updateStage(id: string, next: DeliveryStage) {
    const patch = (d: DeliveryRecord) =>
      d.id === id ? { ...d, stage: next, eta: next === "delivered" ? "Sample · Handoff signed" : d.eta } : d;
    setDeliveries((prev) => prev.map(patch));
    setSelected((prev) => (prev ? patch(prev) : null));
    toast(`Sample dispatch marked ${stageLabel[next]}.`, "success");
  }

  function handleAddSample(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!origin.trim() || !destination.trim() || !cargo.trim()) return;
    const item: DeliveryRecord = {
      id: `SMP-DLV-${305 + deliveries.length}`,
      origin: `${origin.trim()} (Sample)`,
      destination: `${destination.trim()} (Sample)`,
      cargo: cargo.trim(),
      vehicle: "Assigned Utility Vehicle · Sample",
      eta: "Sample · Pending departure",
      stage: "scheduled",
    };
    setDeliveries((prev) => [item, ...prev]);
    setOrigin("");
    setDestination("");
    setCargo("");
    setCreateOpen(false);
    toast("Added sample delivery to this browser session.", "success");
  }

  const inTransitCount = deliveries.filter((d) => d.stage === "in-transit").length;
  const pendingCount = deliveries.filter((d) => d.stage === "scheduled" || d.stage === "loading").length;
  const deliveredCount = deliveries.filter((d) => d.stage === "delivered").length;

  const columns: DataColumn<DeliveryRecord>[] = [
    { id: "id", header: "Dispatch ID", className: "font-mono text-xs whitespace-nowrap text-ink-soft", cell: (r) => r.id },
    {
      id: "route",
      header: "Route (Origin → Destination)",
      cell: (r) => (
        <div className="min-w-[14rem]">
          <p className="flex flex-wrap items-center gap-1.5 font-semibold text-navy">
            <span>{r.origin}</span>
            <ArrowRight className="size-3.5 text-teal-deep" aria-hidden />
            <span>{r.destination}</span>
          </p>
          <p className="mt-0.5 text-xs text-ink-soft">{r.cargo}</p>
        </div>
      ),
    },
    { id: "eta", header: "ETA (Sample)", className: "hidden font-mono text-xs text-ink-soft md:table-cell", cell: (r) => r.eta },
    { id: "stage", header: "Status", cell: (r) => <Badge tone={stageTone[r.stage]}>{stageLabel[r.stage]}</Badge> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Unified Response"
        title="Relief convoys & deliveries"
        description="Track depot-to-shelter supply dispatches, vehicle manifests, and handoff confirmations."
        actions={
          <Button size="sm" onClick={() => setCreateOpen(true)}>
            <Plus className="size-4" aria-hidden />
            Log dispatch (Sample)
          </Button>
        }
      />

      <SampleDataNotice message="Convoy manifests, vehicle tags, and ETAs below are illustrative Sample data (session-editable only; no logistics backend microservice exists yet)." />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="In-transit convoys (Sample)" value={inTransitCount} hint="Sample data" icon={Truck} tone="navy" />
        <StatCard label="Loading / scheduled (Sample)" value={pendingCount} hint="Sample data" icon={Clock} tone="amber" />
        <StatCard label="Delivered handoffs (Sample)" value={deliveredCount} hint="Sample data" icon={CheckCircle2} tone="teal" />
      </div>

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search deliveries"
        searchPlaceholder="Search origin, shelter destination, cargo, or ID..."
        filters={[
          {
            id: "stage",
            label: "Delivery stage",
            value: stage,
            onChange: setStage,
            options: [
              { value: "all", label: "All stages" },
              { value: "scheduled", label: "Scheduled" },
              { value: "loading", label: "Loading" },
              { value: "in-transit", label: "In transit" },
              { value: "delivered", label: "Delivered" },
            ],
          },
        ]}
        onReset={() => {
          setSearch("");
          setStage("all");
        }}
      />

      <DataTable
        caption={`Relief delivery schedule (${filtered.length} Sample data dispatches) — click a row to inspect cargo or update handoff stage`}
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
        title={selected ? `${selected.origin} → ${selected.destination}` : "Delivery detail"}
        badges={selected ? <><Badge tone="amber" className="text-xs">Sample data</Badge><Badge tone={stageTone[selected.stage]}>{stageLabel[selected.stage]}</Badge></> : null}
        footer={<div className="flex justify-end"><Button variant="outline" size="sm" onClick={() => setSelected(null)}>Close</Button></div>}
      >
        {selected ? (
          <>
            <div className="space-y-2 rounded-xl border border-line bg-ivory/75 p-4 text-sm">
              <p className="flex items-center gap-2 text-navy"><Truck className="size-4 text-teal-deep" aria-hidden />{selected.vehicle}</p>
              <p className="flex items-center gap-2 text-ink-soft"><PackageCheck className="size-4 text-teal-deep" aria-hidden />{selected.cargo}</p>
              <p className="font-mono text-xs text-ink-soft">{selected.eta}</p>
            </div>
            <Select label="Update session delivery stage (Sample)" value={selected.stage} onChange={(e) => updateStage(selected.id, e.target.value as DeliveryStage)}>
              <option value="scheduled">Scheduled</option>
              <option value="loading">Loading at depot</option>
              <option value="in-transit">In transit</option>
              <option value="delivered">Delivered &amp; signed</option>
            </Select>
          </>
        ) : null}
      </DetailPanel>

      <Modal open={createOpen} title="Log sample supply dispatch" description="Adds an illustrative delivery row for this browser session." onClose={() => setCreateOpen(false)}>
        <form onSubmit={handleAddSample} className="space-y-4">
          <Input label="Origin depot" placeholder="Central Civic Depot" value={origin} onChange={(e) => setOrigin(e.target.value)} required />
          <Input label="Destination shelter or ward" placeholder="Civic High School Shelter · Sector N1" value={destination} onChange={(e) => setDestination(e.target.value)} required />
          <Input label="Cargo manifest" placeholder="100 water cans + 80 ration packs" value={cargo} onChange={(e) => setCargo(e.target.value)} required />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button type="submit">Add sample dispatch</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
