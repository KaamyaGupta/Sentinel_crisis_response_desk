"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bell, Clock, MapPin, ShieldAlert } from "lucide-react";
import { SampleDataNotice } from "@/components/shared/sample-data-notice";
import { SearchFilterBar } from "@/components/shared/search-filter-bar";
import { Badge, SeverityBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/states";
import type { Severity } from "@/types";

type SampleAdvisory = {
  id: string;
  title: string;
  hazard: "floods" | "cyclones" | "heatwaves" | "landslides" | "industrial";
  hazardLabel: string;
  area: string;
  severity: Severity;
  updated: string;
  summary: string;
  actions: string[];
};

const sampleAdvisories: SampleAdvisory[] = [
  {
    id: "SMP-ADV-101",
    title: "Riverine embankment water-level watch",
    hazard: "floods",
    hazardLabel: "Flood watch",
    area: "North River Ward & Lowland Basin (Sample)",
    severity: "high",
    updated: "Sample · 25 mins ago",
    summary:
      "Upstream rainfall has raised water levels near secondary drainage channels. Low-lying households should review evacuation routes.",
    actions: [
      "Move important documents, medicines, and electronics above ground level",
      "Avoid driving or walking across waterlogged underpasses",
      "Identify your nearest elevated relief shelter in Safe Places",
    ],
  },
  {
    id: "SMP-ADV-102",
    title: "Gusty coastal winds & squall line advisory",
    hazard: "cyclones",
    hazardLabel: "Wind & storm",
    area: "East Harbour & Transit Corridor (Sample)",
    severity: "medium",
    updated: "Sample · 1 hr ago",
    summary:
      "Intermittent 55–65 km/h gusts expected over coastal roads through late evening.",
    actions: [
      "Secure loose balcony items, signage, and rooftop sheets",
      "Charge phones and backup power banks before evening",
      "Stay clear of sagging overhead cables and old tree limbs",
    ],
  },
  {
    id: "SMP-ADV-103",
    title: "Afternoon heat stress precaution notice",
    hazard: "heatwaves",
    hazardLabel: "Heat advisory",
    area: "Central Civic Hub & South Wards (Sample)",
    severity: "medium",
    updated: "Sample · 3 hrs ago",
    summary:
      "High humidity and daytime temperatures may cause heat exhaustion for outdoor workers and older adults.",
    actions: [
      "Drink water regularly and keep oral rehydration salts available",
      "Limit strenuous outdoor errands between 12:00 and 16:00",
      "Check in on elderly neighbours living alone",
    ],
  },
  {
    id: "SMP-ADV-104",
    title: "Hillside drainage inspection & slope caution",
    hazard: "landslides",
    hazardLabel: "Slope caution",
    area: "West Ridge Ghat Road KM 4–9 (Sample)",
    severity: "low",
    updated: "Sample · 5 hrs ago",
    summary:
      "Preventive clearing of roadside culverts is underway following overnight showers; single-lane traffic control active.",
    actions: [
      "Allow extra travel time and follow marshals along Ghat Road",
      "Report fresh road cracks or muddy runoff via SOS or non-urgent report",
    ],
  },
];

export function CitizenAlertsView() {
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("all");
  const [hazard, setHazard] = useState("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sampleAdvisories.filter((item) => {
      if (q) {
        const hay = `${item.title} ${item.area} ${item.summary} ${item.hazardLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (severity !== "all" && item.severity !== severity) return false;
      if (hazard !== "all" && item.hazard !== hazard) return false;
      return true;
    });
  }, [search, severity, hazard]);

  return (
    <div className="space-y-6">
      <SampleDataNotice message="The public advisories below are illustrative Sample data demonstrating alert formatting and protective guidance. Official meteorological and state broadcast feeds are not connected yet." />

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search advisories"
        searchPlaceholder="Search by ward, hazard, or guidance..."
        filters={[
          {
            id: "severity",
            label: "Filter by severity",
            value: severity,
            onChange: setSeverity,
            options: [
              { value: "all", label: "All severities" },
              { value: "critical", label: "Critical" },
              { value: "high", label: "High" },
              { value: "medium", label: "Medium" },
              { value: "low", label: "Low" },
            ],
          },
          {
            id: "hazard",
            label: "Filter by hazard",
            value: hazard,
            onChange: setHazard,
            options: [
              { value: "all", label: "All hazards" },
              { value: "floods", label: "Floods" },
              { value: "cyclones", label: "Wind & cyclones" },
              { value: "heatwaves", label: "Heatwaves" },
              { value: "landslides", label: "Landslides" },
            ],
          },
        ]}
        onReset={() => {
          setSearch("");
          setSeverity("all");
          setHazard("all");
        }}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No sample advisories match your filters"
          message="Reset the severity or hazard filter to view all illustrative public notices."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearch("");
                setSeverity("all");
                setHazard("all");
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4">
          {filtered.map((item) => (
            <Card key={item.id} className="space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="amber" className="text-xs">
                    Sample data
                  </Badge>
                  <Badge tone="neutral" className="text-xs">
                    {item.hazardLabel}
                  </Badge>
                  <span className="font-mono text-xs text-ink-soft">{item.id}</span>
                </div>
                <SeverityBadge severity={item.severity} />
              </div>

              <div>
                <h2 className="text-xl font-semibold text-navy">{item.title}</h2>
                <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-soft">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5 text-teal-deep" aria-hidden />
                    {item.area}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Clock className="size-3.5 text-teal-deep" aria-hidden />
                    {item.updated}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink">{item.summary}</p>
              </div>

              <div className="rounded-xl border border-line bg-ivory/75 p-4">
                <p className="flex items-center gap-2 font-mono text-xs tracking-wide text-navy">
                  <ShieldAlert className="size-3.5 text-teal-deep" aria-hidden />
                  RECOMMENDED PROTECTIVE STEPS
                </p>
                <ul className="mt-2.5 space-y-1.5 text-sm text-navy">
                  {item.actions.map((step) => (
                    <li key={step} className="flex items-start gap-2">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3 text-sm">
                <Link
                  href={`/disasters#${item.hazard}`}
                  className="inline-flex items-center gap-1.5 font-medium text-teal-deep hover:underline"
                >
                  Read full {item.hazardLabel.toLowerCase()} guide
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
                <Link
                  href="/citizen/safe-places"
                  className="inline-flex items-center gap-1.5 text-ink-soft hover:text-navy"
                >
                  <Bell className="size-3.5" aria-hidden />
                  Check nearby safe shelters
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
