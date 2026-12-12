"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckSquare, Plus, RotateCcw, Square, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/forms";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

const KIT_STORAGE_KEY = "disaster_kit_checklist";

type KitCategory = "Water & Food" | "Medical & Hygiene" | "Power & Tools" | "Documents & Family";

type KitItem = {
  id: string;
  label: string;
  detail: string;
  category: KitCategory;
  custom?: boolean;
};

const baseItems: KitItem[] = [
  { id: "water", label: "Drinking water (3 days)", detail: "At least 3 litres per person per day in clean sealed bottles.", category: "Water & Food" },
  { id: "food", label: "Ready-to-eat non-perishable food", detail: "Dry rations, roasted grains, energy bars, and infant food if needed.", category: "Water & Food" },
  { id: "ors", label: "Water purification tablets & ORS", detail: "Chlorine tablets and oral rehydration salt packets.", category: "Water & Food" },
  { id: "meds", label: "7-day supply of regular medicines", detail: "Prescriptions clearly labelled with dosage instructions.", category: "Medical & Hygiene" },
  { id: "firstaid", label: "First-aid kit & antiseptic", detail: "Bandages, sterile gauze, antiseptic wipes, scissors, and thermometer.", category: "Medical & Hygiene" },
  { id: "hygiene", label: "Soap, masks & sanitation supplies", detail: "Hand sanitiser, masks, sanitary pads/diapers, and dry towels.", category: "Medical & Hygiene" },
  { id: "torch", label: "LED torch & spare batteries", detail: "Avoid candles near possible gas or fuel leaks.", category: "Power & Tools" },
  { id: "powerbank", label: "Charged power bank & cables", detail: "Keep topped up ahead of severe weather watches.", category: "Power & Tools" },
  { id: "radio", label: "Battery or hand-crank radio & whistle", detail: "Follow official broadcasts and signal rescuers without shouting.", category: "Power & Tools" },
  { id: "docs", label: "Waterproof pouch of ID & medical copies", detail: "Aadhaar/ID, insurance, property records, and emergency contacts on paper.", category: "Documents & Family" },
  { id: "cash", label: "Small-denomination emergency cash", detail: "ATMs and card terminals may be offline during power cuts.", category: "Documents & Family" },
  { id: "clothes", label: "Sturdy footwear, rain cover & warm layer", detail: "Closed shoes protect against debris and contaminated water.", category: "Documents & Family" },
];

const categories: ("All" | KitCategory)[] = [
  "All",
  "Water & Food",
  "Medical & Hygiene",
  "Power & Tools",
  "Documents & Family",
];

type StoredChecklist = {
  checked: string[];
  customItems: KitItem[];
};

export function CitizenPreparednessView() {
  const toast = useToast();
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [customItems, setCustomItems] = useState<KitItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<"All" | KitCategory>("All");
  const [newLabel, setNewLabel] = useState("");
  const [newCategory, setNewCategory] = useState<KitCategory>("Medical & Hygiene");
  const [resetOpen, setResetOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KIT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredChecklist>;
        if (Array.isArray(parsed.checked)) setCheckedIds(parsed.checked);
        if (Array.isArray(parsed.customItems)) setCustomItems(parsed.customItems);
      }
    } catch {
      // Ignore invalid local storage state.
    }
    setLoaded(true);
  }, []);

  function saveState(nextChecked: string[], nextCustom: KitItem[]) {
    setCheckedIds(nextChecked);
    setCustomItems(nextCustom);
    try {
      localStorage.setItem(
        KIT_STORAGE_KEY,
        JSON.stringify({ checked: nextChecked, customItems: nextCustom }),
      );
    } catch {
      // Ignore storage quota failure.
    }
  }

  const allItems = useMemo(() => [...baseItems, ...customItems], [customItems]);
  const visibleItems = useMemo(
    () =>
      activeCategory === "All"
        ? allItems
        : allItems.filter((item) => item.category === activeCategory),
    [activeCategory, allItems],
  );

  const completedCount = allItems.filter((item) => checkedIds.includes(item.id)).length;
  const pct = allItems.length === 0 ? 0 : Math.round((completedCount / allItems.length) * 100);

  function toggleItem(id: string) {
    const next = checkedIds.includes(id)
      ? checkedIds.filter((x) => x !== id)
      : [...checkedIds, id];
    saveState(next, customItems);
  }

  function handleAddCustom(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newLabel.trim()) return;
    const item: KitItem = {
      id: `custom-${Date.now()}`,
      label: newLabel.trim(),
      detail: "Custom household item",
      category: newCategory,
      custom: true,
    };
    saveState(checkedIds, [...customItems, item]);
    setNewLabel("");
    toast("Added item to your household kit.", "success");
  }

  function removeCustom(id: string) {
    saveState(
      checkedIds.filter((x) => x !== id),
      customItems.filter((item) => item.id !== id),
    );
  }

  if (!loaded) return null;

  return (
    <div className="space-y-6">
      <Card className="space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs text-teal-deep">72-HOUR GO-BAG READINESS</p>
            <h2 className="mt-1 text-2xl font-semibold text-navy">
              {completedCount} of {allItems.length} essentials packed ({pct}%)
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="teal" className="text-xs normal-case">Saved on this device</Badge>
            <Button variant="ghost" size="sm" onClick={() => setResetOpen(true)} disabled={checkedIds.length === 0 && customItems.length === 0}>
              <RotateCcw className="size-4" aria-hidden />
              Reset
            </Button>
          </div>
        </div>

        <div className="h-3 w-full overflow-hidden rounded-full bg-mist" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-teal transition-all" style={{ width: `${pct}%` }} />
        </div>

        <div className="flex flex-wrap gap-2 pt-1" role="tablist" aria-label="Checklist categories">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  active ? "bg-navy text-ivory" : "bg-ivory-deep text-navy hover:bg-mist",
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        {visibleItems.map((item) => {
          const checked = checkedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className={cn(
                "surface flex items-start justify-between gap-3 p-4 transition-colors",
                checked ? "border-teal/50 bg-teal-soft/25" : "",
              )}
            >
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => toggleItem(item.id)}
                className="flex flex-1 items-start gap-3 text-left"
              >
                {checked ? (
                  <CheckSquare className="mt-0.5 size-5 shrink-0 text-teal-deep" aria-hidden />
                ) : (
                  <Square className="mt-0.5 size-5 shrink-0 text-ink-soft" aria-hidden />
                )}
                <span>
                  <span className={cn("block text-sm font-semibold text-navy", checked ? "line-through opacity-75" : "")}>
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-ink-soft">{item.detail}</span>
                  <span className="mt-1.5 inline-block font-mono text-[11px] text-teal-deep">{item.category}</span>
                </span>
              </button>
              {item.custom ? (
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={`Remove ${item.label}`}
                  onClick={() => removeCustom(item.id)}
                >
                  <Trash2 className="size-4 text-ink-soft" aria-hidden />
                </Button>
              ) : null}
            </div>
          );
        })}
      </div>

      <Card className="space-y-4 p-5">
        <CardTitle>Add a custom household item</CardTitle>
        <form onSubmit={handleAddCustom} className="grid gap-3 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-6">
            <Input
              label="Item name"
              placeholder="e.g., Spare reading glasses, child inhaler, pet carrier"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
            />
          </div>
          <div className="sm:col-span-4">
            <Select label="Category" value={newCategory} onChange={(e) => setNewCategory(e.target.value as KitCategory)}>
              <option value="Medical & Hygiene">Medical &amp; Hygiene</option>
              <option value="Water & Food">Water &amp; Food</option>
              <option value="Power & Tools">Power &amp; Tools</option>
              <option value="Documents & Family">Documents &amp; Family</option>
            </Select>
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" variant="secondary" className="w-full">
              <Plus className="size-4" aria-hidden />
              Add item
            </Button>
          </div>
        </form>
      </Card>

      <Modal
        open={resetOpen}
        title="Reset emergency kit checklist?"
        description="This clears all checked ticks and custom household items saved in this browser."
        onClose={() => setResetOpen(false)}
      >
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setResetOpen(false)}>Cancel</Button>
          <Button
            variant="danger"
            onClick={() => {
              saveState([], []);
              setResetOpen(false);
              toast("Checklist reset.", "info");
            }}
          >
            Reset checklist
          </Button>
        </div>
      </Modal>
    </div>
  );
}
