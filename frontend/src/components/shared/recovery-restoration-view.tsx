"use client";

import { useMemo, useState } from "react";
import { Droplets, Radio, Route, Zap } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { SampleDataNotice } from "@/components/shared/sample-data-notice";
import { Badge } from "@/components/ui/badge";
import { Card, CardTitle } from "@/components/ui/card";
import { Timeline } from "@/components/ui/timeline";
import { cn } from "@/lib/utils";

type ServiceGroup = "All" | "Water" | "Power" | "Roads" | "Telecoms";

type RestorationItem = {
  id: string;
  group: Exclude<ServiceGroup, "All">;
  name: string;
  area: string;
  pct: number;
  status: string;
  tone: "teal" | "amber" | "navy";
  nextStep: string;
};

const serviceItems: RestorationItem[] = [
  { id: "SMP-RST-01", group: "Water", name: "Municipal piped drinking water", area: "Wards 1–6 (Sample)", pct: 88, status: "Mostly restored", tone: "teal", nextStep: "Sample · Final pressure flush underway on North River Lane." },
  { id: "SMP-RST-02", group: "Power", name: "Residential 11kV feeders & streetlights", area: "Central & South Wards (Sample)", pct: 76, status: "Reconnecting", tone: "teal", nextStep: "Sample · Dry-out safety tests completing on 2 low-lying transformers." },
  { id: "SMP-RST-03", group: "Roads", name: "Local bus routes & school approach lanes", area: "East Basin & Ghat Road (Sample)", pct: 64, status: "Clearing underway", tone: "amber", nextStep: "Sample · Culvert repairs scheduled so morning school buses can pass." },
  { id: "SMP-RST-04", group: "Telecoms", name: "Mobile towers & fibre backhaul", area: "All District Sectors (Sample)", pct: 94, status: "Normalising", tone: "navy", nextStep: "Sample · Backup batteries replaced at remaining hillside mast." },
];

const restorationTimeline = [
  { title: "94% of mobile & emergency comms restored (Sample)", detail: "Voice and SMS congestion cleared across all wards.", time: "Sample · Today, 09:30" },
  { title: "East Basin water treatment plant back at full output (Sample)", detail: "Quality samples passed; tankers phased down as taps resume.", time: "Sample · Yesterday, 18:15" },
  { title: "Ring Road bridge cleared for public transit (Sample)", detail: "Civil engineers certified abutments safe for buses and supply vans.", time: "Sample · Day 2" },
];

const groupIcons = { Water: Droplets, Power: Zap, Roads: Route, Telecoms: Radio };

export function RecoveryRestorationView() {
  const [group, setGroup] = useState<ServiceGroup>("All");

  const visible = useMemo(
    () => (group === "All" ? serviceItems : serviceItems.filter((item) => item.group === group)),
    [group],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Recovery Workspace"
        title="Essential service restoration"
        description="Follow how clean water, household electricity, neighbourhood roads, and phone networks are returning to normal."
      />

      <SampleDataNotice message="All reconnection percentages and restoration timelines below are illustrative Sample data." />

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter utility services">
        {(["All", "Water", "Power", "Roads", "Telecoms"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={group === tab}
            onClick={() => setGroup(tab)}
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
              group === tab ? "bg-navy text-ivory" : "border border-line bg-paper text-navy hover:bg-mist",
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {visible.map((item) => {
            const Icon = groupIcons[item.group];
            return (
              <Card key={item.id} className="space-y-3 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-9 place-items-center rounded-lg bg-teal-soft text-teal-deep">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <div>
                      <h2 className="text-base font-semibold text-navy">{item.name}</h2>
                      <p className="text-xs text-ink-soft">{item.area}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge tone="amber" className="text-xs">Sample data</Badge>
                    <Badge tone={item.tone}>{item.status}</Badge>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-ink-soft">Service restored (Sample)</span>
                    <span className="font-semibold text-navy">{item.pct}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-mist">
                    <div className={cn("h-full rounded-full", item.pct >= 75 ? "bg-teal" : "bg-amber")} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>

                <p className="text-sm text-ink-soft">{item.nextStep}</p>
              </Card>
            );
          })}
        </div>

        <Card className="space-y-4 p-6 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <CardTitle>Reconnection timeline</CardTitle>
            <Badge tone="amber" className="text-xs">Sample data</Badge>
          </div>
          <Timeline items={restorationTimeline} />
        </Card>
      </div>
    </div>
  );
}
