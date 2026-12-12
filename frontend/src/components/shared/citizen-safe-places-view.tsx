"use client";

import { useMemo, useState } from "react";
import { Accessibility, Droplets, HeartPulse, House, MapPin, ShieldCheck } from "lucide-react";
import { SampleDataNotice } from "@/components/shared/sample-data-notice";
import { SearchFilterBar } from "@/components/shared/search-filter-bar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/states";
import { cn } from "@/lib/utils";

type PlaceType = "shelter" | "medical" | "water";

type SafePlace = {
  id: string;
  name: string;
  type: PlaceType;
  typeLabel: string;
  ward: string;
  landmark: string;
  readinessPct: number;
  statusText: string;
  features: string[];
  x: number;
  y: number;
};

const samplePlaces: SafePlace[] = [
  {
    id: "SMP-SH-01",
    name: "Civic High School Elevated Shelter",
    type: "shelter",
    typeLabel: "Relief shelter",
    ward: "Sector N1 · North River Ward (Sample)",
    landmark: "Opposite Municipal Water Tower, Gate 2",
    readinessPct: 82,
    statusText: "Sample · Open for standby reception",
    features: ["Wheelchair ramp", "Drinking water", "Backup generator"],
    x: 110,
    y: 78,
  },
  {
    id: "SMP-MD-02",
    name: "Central Community Triage & First-Aid Post",
    type: "medical",
    typeLabel: "Medical aid post",
    ward: "Sector C2 · Central Civic Hub (Sample)",
    landmark: "Ground floor, District Auditorium Annex",
    readinessPct: 90,
    statusText: "Sample · First-aid & triage staffed",
    features: ["First-aid desk", "Maternal care corner", "Ambulance bay"],
    x: 245,
    y: 122,
  },
  {
    id: "SMP-SH-03",
    name: "Ward 6 Multipurpose Cyclone & Flood Hall",
    type: "shelter",
    typeLabel: "Relief shelter",
    ward: "Sector E3 · East Lowland Basin (Sample)",
    landmark: "200m east of Ring Road Overpass",
    readinessPct: 68,
    statusText: "Sample · Bedding & kitchen staged",
    features: ["Community kitchen", "Family partitions", "Accessible washrooms"],
    x: 375,
    y: 96,
  },
  {
    id: "SMP-WT-04",
    name: "South Transit Drinking Water & Kit Point",
    type: "water",
    typeLabel: "Water & supply point",
    ward: "Sector S4 · South Transit Corridor (Sample)",
    landmark: "Bus Depot Forecourt Bay B",
    readinessPct: 88,
    statusText: "Sample · Tanker & dry ration distribution",
    features: ["Potable water taps", "ORS packets", "Charging strip"],
    x: 300,
    y: 192,
  },
];

const typeIcon: Record<PlaceType, typeof House> = {
  shelter: House,
  medical: HeartPulse,
  water: Droplets,
};

export function CitizenSafePlacesView() {
  const [search, setSearch] = useState("");
  const [placeType, setPlaceType] = useState("all");
  const [selectedId, setSelectedId] = useState(samplePlaces[0].id);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return samplePlaces.filter((place) => {
      if (q) {
        const hay = `${place.name} ${place.ward} ${place.landmark} ${place.features.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (placeType !== "all" && place.type !== placeType) return false;
      return true;
    });
  }, [search, placeType]);

  const activePlace = filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? null;

  return (
    <div className="space-y-6">
      <SampleDataNotice message="All shelter locations, landmarks, and readiness bars on this screen are illustrative Sample data. Confirm real evacuation centres with your local municipal or district authority." />

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search safe places"
        searchPlaceholder="Search by ward, facility, accessibility, or landmark..."
        filters={[
          {
            id: "type",
            label: "Facility type",
            value: placeType,
            onChange: setPlaceType,
            options: [
              { value: "all", label: "All facility types" },
              { value: "shelter", label: "Relief shelters" },
              { value: "medical", label: "Medical aid posts" },
              { value: "water", label: "Water & supply points" },
            ],
          },
        ]}
        onReset={() => {
          setSearch("");
          setPlaceType("all");
        }}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No sample facilities match your search"
          message="Clear the search box or select All facility types to view every illustrative safe location."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearch("");
                setPlaceType("all");
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-navy">Sector locator preview</h2>
                <p className="text-xs text-ink-soft">Select a marker to highlight facility details</p>
              </div>
              <Badge tone="amber" className="text-xs">Sample data</Badge>
            </div>

            <div className="overflow-hidden rounded-xl border border-line bg-ivory p-3">
              <svg viewBox="0 0 480 250" className="h-auto w-full" role="img" aria-label="Illustrative sector locator diagram">
                <defs>
                  <pattern id="safe-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#DDD9D0" strokeWidth="0.7" />
                  </pattern>
                </defs>
                <rect width="480" height="250" fill="url(#safe-grid)" />
                <path d="M 0 155 Q 150 125 270 150 T 480 115" fill="none" stroke="#E4F0EE" strokeWidth="16" />
                <path d="M 60 0 L 185 250 M 0 85 L 480 185" stroke="#DDD9D0" strokeWidth="2" strokeDasharray="5 5" />

                {filtered.map((place, index) => {
                  const active = activePlace?.id === place.id;
                  return (
                    <g
                      key={place.id}
                      transform={`translate(${place.x}, ${place.y})`}
                      className="cursor-pointer"
                      onClick={() => setSelectedId(place.id)}
                    >
                      {active ? <circle r="20" fill="#477C78" opacity="0.2" /> : null}
                      <circle r={active ? "12" : "9"} fill={active ? "#172D46" : "#477C78"} stroke="#FFFCF8" strokeWidth="2" />
                      <text y="3.5" textAnchor="middle" fill="#FFFCF8" fontSize="9" fontWeight="700">
                        {index + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {activePlace ? (
              <div className="rounded-xl border border-line bg-ivory/75 p-4 text-sm">
                <p className="font-mono text-xs text-teal-deep">{activePlace.id} · SELECTED MARKER</p>
                <p className="mt-1 font-semibold text-navy">{activePlace.name}</p>
                <p className="mt-1 text-xs text-ink-soft">{activePlace.landmark}</p>
              </div>
            ) : null}

            <div className="rounded-xl border border-line bg-paper p-4 text-xs text-ink-soft">
              <p className="flex items-center gap-1.5 font-semibold text-navy">
                <ShieldCheck className="size-4 text-teal-deep" aria-hidden />
                Before leaving for a shelter
              </p>
              <p className="mt-1.5 leading-relaxed">
                Carry regular medicines, ID copies, drinking water, a torch, and written family phone numbers. Turn off household gas and main electricity if water is entering.
              </p>
            </div>
          </Card>

          <div className="space-y-4 lg:col-span-7">
            {filtered.map((place, index) => {
              const Icon = typeIcon[place.type];
              const selected = activePlace?.id === place.id;
              return (
                <Card
                  key={place.id}
                  className={cn(
                    "space-y-4 p-5 transition-colors",
                    selected ? "border-navy ring-1 ring-navy/20" : "",
                  )}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-teal-soft font-mono text-sm font-semibold text-teal-deep">
                        {index + 1}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone="neutral" className="text-xs">{place.typeLabel}</Badge>
                          <Badge tone="amber" className="text-xs">Sample data</Badge>
                        </div>
                        <h3 className="mt-2 text-lg font-semibold text-navy">{place.name}</h3>
                      </div>
                    </div>
                    <Button
                      variant={selected ? "secondary" : "outline"}
                      size="sm"
                      onClick={() => setSelectedId(place.id)}
                    >
                      <Icon className="size-4" aria-hidden />
                      {selected ? "Highlighted" : "Locate on grid"}
                    </Button>
                  </div>

                  <div className="space-y-1 text-sm text-ink-soft">
                    <p className="flex items-center gap-1.5 text-navy">
                      <MapPin className="size-4 shrink-0 text-teal-deep" aria-hidden />
                      {place.ward}
                    </p>
                    <p className="pl-5 text-xs">{place.landmark}</p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-ink-soft">{place.statusText}</span>
                      <span className="font-mono text-navy">{place.readinessPct}% readiness (Sample)</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-mist">
                      <div className="h-full rounded-full bg-teal" style={{ width: `${place.readinessPct}%` }} />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3">
                    <Accessibility className="size-4 text-teal-deep" aria-hidden />
                    {place.features.map((feat) => (
                      <span key={feat} className="rounded-md bg-ivory-deep px-2.5 py-1 text-xs text-navy">
                        {feat}
                      </span>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
