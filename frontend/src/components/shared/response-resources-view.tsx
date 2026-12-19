"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Boxes, MapPin, Package, Warehouse } from "lucide-react";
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

type StockHealth = "adequate" | "watch" | "low";
type ResourceCategory = "Water & Hydration" | "Food & Rations" | "Medical & Hygiene" | "Shelter & Power";

type ResourceItem = {
  id: string;
  name: string;
  category: ResourceCategory;
  depot: string;
  available: number;
  target: number;
  unit: string;
  batchSize: number;
  health: StockHealth;
  notes: string;
};

const initialResources: ResourceItem[] = [
  { id: "SMP-RES-01", name: "Sealed drinking water (20L cans)", category: "Water & Hydration", depot: "Central Civic Depot · Sector C2 (Sample)", available: 640, target: 800, unit: "cans", batchSize: 40, health: "adequate", notes: "Sample stock · Palleted for rapid loading onto ward tankers." },
  { id: "SMP-RES-02", name: "72-hour family dry ration kits", category: "Food & Rations", depot: "South Transit Warehouse · Sector S4 (Sample)", available: 290, target: 500, unit: "kits", batchSize: 30, health: "watch", notes: "Sample stock · Contains rice, pulses, oil, salt, and high-energy biscuits." },
  { id: "SMP-RES-03", name: "Chlorine tablets & ORS cartons", category: "Medical & Hygiene", depot: "District Health Store · Sector C2 (Sample)", available: 95, target: 300, unit: "cartons", batchSize: 15, health: "low", notes: "Sample stock · Priority replenishment requested for East Basin shelters." },
  { id: "SMP-RES-04", name: "Heavy-duty tarpaulins & rope sets", category: "Shelter & Power", depot: "North River Staging · Sector N1 (Sample)", available: 310, target: 360, unit: "sets", batchSize: 25, health: "adequate", notes: "Sample stock · Waterproof 18x24ft sheets for temporary roof cover." },
  { id: "SMP-RES-05", name: "Portable 5kVA diesel generators", category: "Shelter & Power", depot: "Municipal Engineering Yard · Sector C2 (Sample)", available: 7, target: 14, unit: "units", batchSize: 1, health: "watch", notes: "Sample stock · Reserved for shelter lighting and triage cold-chain boxes." },
];

const healthTone: Record<StockHealth, "teal" | "amber" | "alert"> = { adequate: "teal", watch: "amber", low: "alert" };
const healthLabel: Record<StockHealth, string> = { adequate: "Adequate", watch: "Reorder watch", low: "Critical low" };

function computeHealth(available: number, target: number): StockHealth {
  const pct = target === 0 ? 0 : (available / target) * 100;
  if (pct < 40) return "low";
  if (pct < 70) return "watch";
  return "adequate";
}

export function ResponseResourcesView({ mode = "response" }: { mode?: "response" | "command" }) {
  const toast = useToast();
  const [items, setItems] = useState<ResourceItem[]>(initialResources);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [health, setHealth] = useState("all");
  const [selected, setSelected] = useState<ResourceItem | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (q && !`${item.name} ${item.depot} ${item.id}`.toLowerCase().includes(q)) return false;
      if (category !== "all" && item.category !== category) return false;
      if (health !== "all" && item.health !== health) return false;
      return true;
    });
  }, [items, search, category, health]);

  function allocateSampleBatch(id: string) {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextAvail = Math.max(0, item.available - item.batchSize);
        const updated = { ...item, available: nextAvail, health: computeHealth(nextAvail, item.target) };
        setSelected(updated);
        return updated;
      }),
    );
    toast("Sample batch allocated for this browser session.", "success");
  }

  function updateHealthOverride(id: string, nextHealth: StockHealth) {
    const patch = (item: ResourceItem) => (item.id === id ? { ...item, health: nextHealth } : item);
    setItems((prev) => prev.map(patch));
    setSelected((prev) => (prev ? patch(prev) : null));
    toast(`Sample stock status set to ${healthLabel[nextHealth]}.`, "info");
  }

  const lowCount = items.filter((i) => i.health === "low" || i.health === "watch").length;
  const adequateCount = items.filter((i) => i.health === "adequate").length;

  const columns: DataColumn<ResourceItem>[] = [
    { id: "id", header: "Stock ID", className: "font-mono text-xs whitespace-nowrap text-ink-soft", cell: (r) => r.id },
    {
      id: "item",
      header: "Supply item & depot",
      cell: (r) => (
        <div className="min-w-[13rem]">
          <p className="font-semibold text-navy">{r.name}</p>
          <p className="mt-0.5 text-xs text-ink-soft">{r.depot}</p>
        </div>
      ),
    },
    {
      id: "category",
      header: "Category",
      className: "hidden md:table-cell",
      cell: (r) => <Badge tone="neutral" className="text-xs normal-case">{r.category}</Badge>,
    },
    {
      id: "stock",
      header: "Stock level (Sample data)",
      className: "min-w-[12rem]",
      cell: (r) => {
        const pct = Math.min(100, Math.round((r.available / r.target) * 100));
        const bar = r.health === "low" ? "bg-alert" : r.health === "watch" ? "bg-amber" : "bg-teal";
        return (
          <div className="space-y-1">
            <div className="flex justify-between font-mono text-xs">
              <span className="text-navy">{r.available} {r.unit}</span>
              <span className="text-ink-soft">/ {r.target} (Sample)</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-mist">
              <div className={cn("h-full rounded-full transition-all", bar)} style={{ width: `${pct}%` }} />
            </div>
          </div>
        );
      },
    },
    { id: "health", header: "Status", cell: (r) => <Badge tone={healthTone[r.health]}>{healthLabel[r.health]}</Badge> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={mode === "command" ? "Government Command" : "Unified Response"}
        title={mode === "command" ? "Strategic reserve & supply stockpiles" : "Relief & resource inventory"}
        description="Monitor water, food rations, medical consumables, tarpaulins, and generator reserves."
      />

      <SampleDataNotice message="All warehouse stock quantities, target levels, and session allocations below are illustrative Sample data (no inventory backend endpoint exists yet)." />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Tracked supply lines (Sample)" value={items.length} hint="Sample data" icon={Boxes} tone="navy" />
        <StatCard label="Adequate reserves (Sample)" value={adequateCount} hint=">= 70% target (Sample)" icon={Package} tone="teal" />
        <StatCard label="Watch / low threshold (Sample)" value={lowCount} hint="Needs restock (Sample)" icon={AlertTriangle} tone="amber" />
      </div>

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search resources"
        searchPlaceholder="Search supply name, depot, or ID..."
        filters={[
          {
            id: "category",
            label: "Category",
            value: category,
            onChange: setCategory,
            options: [
              { value: "all", label: "All categories" },
              { value: "Water & Hydration", label: "Water & Hydration" },
              { value: "Food & Rations", label: "Food & Rations" },
              { value: "Medical & Hygiene", label: "Medical & Hygiene" },
              { value: "Shelter & Power", label: "Shelter & Power" },
            ],
          },
          {
            id: "health",
            label: "Stock status",
            value: health,
            onChange: setHealth,
            options: [
              { value: "all", label: "All stock levels" },
              { value: "adequate", label: "Adequate" },
              { value: "watch", label: "Reorder watch" },
              { value: "low", label: "Critical low" },
            ],
          },
        ]}
        onReset={() => {
          setSearch("");
          setCategory("all");
          setHealth("all");
        }}
      />

      <DataTable
        caption={`Supply inventory (${filtered.length} Sample data lines) — click a row to inspect depot details or test session allocation`}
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
        title={selected?.name ?? "Resource detail"}
        badges={selected ? <><Badge tone="amber" className="text-xs">Sample data</Badge><Badge tone={healthTone[selected.health]}>{healthLabel[selected.health]}</Badge></> : null}
        footer={
          selected ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Button size="sm" onClick={() => allocateSampleBatch(selected.id)} disabled={selected.available === 0}>
                Allocate {selected.batchSize} {selected.unit} (Sample)
              </Button>
              <Button variant="outline" size="sm" onClick={() => setSelected(null)}>Close</Button>
            </div>
          ) : null
        }
      >
        {selected ? (
          <>
            <div className="space-y-2 rounded-xl border border-line bg-ivory/75 p-4 text-sm">
              <p className="flex items-center gap-2 text-navy"><Warehouse className="size-4 text-teal-deep" aria-hidden />{selected.depot}</p>
              <p className="flex items-center gap-2 text-ink-soft"><MapPin className="size-4 text-teal-deep" aria-hidden />{selected.category}</p>
              <p className="font-mono text-xs text-navy">Available: {selected.available} / {selected.target} {selected.unit} (Sample data)</p>
            </div>
            <p className="rounded-xl border border-line bg-paper p-4 text-sm leading-relaxed text-ink">{selected.notes}</p>
            <Select label="Session stock status tag (Sample)" value={selected.health} onChange={(e) => updateHealthOverride(selected.id, e.target.value as StockHealth)}>
              <option value="adequate">Adequate</option>
              <option value="watch">Reorder watch</option>
              <option value="low">Critical low</option>
            </Select>
          </>
        ) : null}
      </DetailPanel>
    </div>
  );
}
