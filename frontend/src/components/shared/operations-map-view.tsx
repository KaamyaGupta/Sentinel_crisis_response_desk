"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, HeartPulse, House, Layers, MapPin, Users } from "lucide-react";
import { IncidentDetailDrawer } from "@/components/shared/incident-detail-drawer";
import { PageHeader } from "@/components/shared/page-header";
import { SampleDataNotice } from "@/components/shared/sample-data-notice";
import { Badge, SeverityBadge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { fetchIncidents } from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import { cn } from "@/lib/utils";
import type { Incident } from "@/types";

type LayerId = "incidents" | "teams" | "medical" | "shelters";

type MapPoint = {
  id: string;
  layer: LayerId;
  label: string;
  sublabel: string;
  badgeText: string;
  tone: "alert" | "amber" | "teal" | "navy";
  x: number;
  y: number;
  isSample: boolean;
  incident?: Incident;
};

const sampleOverlays: Omit<MapPoint, "incident">[] = [
  { id: "SMP-TM-1", layer: "teams", label: "SAR Boat Unit 2 (Sample)", sublabel: "Sector N1 · Embankment patrol", badgeText: "On site · Sample", tone: "navy", x: 120, y: 82, isSample: true },
  { id: "SMP-TM-2", layer: "teams", label: "Volunteer Relief Crew C (Sample)", sublabel: "Sector S4 · Depot staging", badgeText: "Standby · Sample", tone: "navy", x: 325, y: 215, isSample: true },
  { id: "SMP-MD-1", layer: "medical", label: "District General Hospital (Sample)", sublabel: "Sector C2 · Trauma & ICU", badgeText: "Accepting · Sample", tone: "teal", x: 245, y: 128, isSample: true },
  { id: "SMP-MD-2", layer: "medical", label: "East Basin Triage Post (Sample)", sublabel: "Sector E3 · Mobile clinic", badgeText: "Priority · Sample", tone: "amber", x: 398, y: 112, isSample: true },
  { id: "SMP-SH-1", layer: "shelters", label: "Civic High School Shelter (Sample)", sublabel: "Sector N1 · Elevated hall", badgeText: "Open · Sample", tone: "teal", x: 158, y: 66, isSample: true },
  { id: "SMP-SH-2", layer: "shelters", label: "Ward 6 Relief Hall (Sample)", sublabel: "Sector E3 · Ring Road", badgeText: "Open · Sample", tone: "teal", x: 422, y: 174, isSample: true },
];

const layerMeta: { id: LayerId; label: string; icon: typeof AlertTriangle; dot: string }[] = [
  { id: "incidents", label: "Live incidents", icon: AlertTriangle, dot: "bg-alert" },
  { id: "teams", label: "Teams (Sample)", icon: Users, dot: "bg-navy" },
  { id: "medical", label: "Medical (Sample)", icon: HeartPulse, dot: "bg-teal" },
  { id: "shelters", label: "Shelters (Sample)", icon: House, dot: "bg-amber" },
];

const incidentSlots = [
  { x: 95, y: 132 },
  { x: 210, y: 78 },
  { x: 350, y: 92 },
  { x: 278, y: 185 },
  { x: 165, y: 205 },
  { x: 438, y: 222 },
];

export function OperationsMapView({ mode = "response" }: { mode?: "response" | "command" }) {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [enabledLayers, setEnabledLayers] = useState<Record<LayerId, boolean>>({
    incidents: true,
    teams: true,
    medical: true,
    shelters: true,
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [drawerIncident, setDrawerIncident] = useState<Incident | null>(null);

  useEffect(() => {
    const token = getValidToken();
    if (!token) return;
    fetchIncidents(token)
      .then((res) => setIncidents(res.incidents ?? []))
      .catch(() => setIncidents([]));
  }, []);

  const points = useMemo<MapPoint[]>(() => {
    const activeIncidents = incidents
      .filter((i) => i.status !== "closed")
      .slice(0, 6)
      .map((inc, idx) => {
        const slot = incidentSlots[idx % incidentSlots.length];
        return {
          id: `INC-${inc._id}`,
          layer: "incidents" as LayerId,
          label: inc.title,
          sublabel: inc.location,
          badgeText: `${inc.severity} · ${inc.status}`,
          tone: (inc.severity === "critical" ? "alert" : "amber") as "alert" | "amber",
          x: slot.x,
          y: slot.y,
          isSample: false,
          incident: inc,
        };
      });

    return [...activeIncidents, ...sampleOverlays].filter((pt) => enabledLayers[pt.layer]);
  }, [enabledLayers, incidents]);

  const activePoint = points.find((p) => p.id === selectedId) ?? points[0] ?? null;

  function toggleLayer(id: LayerId) {
    setEnabledLayers((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={mode === "command" ? "Government Command" : "Unified Response"}
        title={mode === "command" ? "Regional command situation map" : "Operations sector map"}
        description="Toggle operational layers and select any marker or side-list item to inspect sector activity."
      />

      <SampleDataNotice message="Spatial grid positions and team, hospital, and shelter overlays are illustrative Sample data (no GIS library is installed). Live incident titles and statuses come from the incident service." />

      <div className="surface flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-2 text-sm font-medium text-navy">
          <Layers className="size-4 text-teal-deep" aria-hidden />
          <span>Map layers</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {layerMeta.map((layer) => {
            const on = enabledLayers[layer.id];
            return (
              <button
                key={layer.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggleLayer(layer.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                  on ? "border-navy bg-navy text-ivory" : "border-line bg-paper text-ink-soft hover:text-navy",
                )}
              >
                <span className={cn("size-2 rounded-full", layer.dot)} aria-hidden />
                {layer.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="space-y-4 p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle>District sector grid (A1–D4)</CardTitle>
              <p className="text-xs text-ink-soft">Styled cartographic placeholder · Click any marker</p>
            </div>
            <Badge tone="amber" className="text-xs">Grid coordinates: Sample data</Badge>
          </div>

          <div className="overflow-hidden rounded-xl border border-line bg-ivory p-3">
            <svg viewBox="0 0 520 280" className="h-auto w-full" role="img" aria-label="Sector operations grid placeholder">
              <defs>
                <pattern id="ops-grid" width="52" height="56" patternUnits="userSpaceOnUse">
                  <path d="M 52 0 L 0 0 0 56" fill="none" stroke="#DDD9D0" strokeWidth="0.9" />
                </pattern>
              </defs>
              <rect width="520" height="280" fill="url(#ops-grid)" />
              <path d="M 0 162 C 140 135, 250 185, 380 142 C 445 120, 485 130, 520 112" fill="none" stroke="#E4F0EE" strokeWidth="18" />
              <path d="M 80 0 L 210 280 M 0 95 L 520 205" stroke="#DDD9D0" strokeWidth="2" strokeDasharray="6 5" />

              <text x="12" y="20" fill="#5C6773" fontSize="10" fontFamily="monospace">SEC-N1 · NORTH RIVER</text>
              <text x="275" y="20" fill="#5C6773" fontSize="10" fontFamily="monospace">SEC-E3 · EAST BASIN</text>
              <text x="12" y="268" fill="#5C6773" fontSize="10" fontFamily="monospace">SEC-C2 · CENTRAL HUB</text>
              <text x="275" y="268" fill="#5C6773" fontSize="10" fontFamily="monospace">SEC-S4 · SOUTH CORRIDOR</text>

              {points.map((pt) => {
                const selected = activePoint?.id === pt.id;
                const fill =
                  pt.layer === "incidents"
                    ? "#B94D49"
                    : pt.layer === "teams"
                      ? "#172D46"
                      : pt.layer === "medical"
                        ? "#477C78"
                        : "#D69B43";
                return (
                  <g
                    key={pt.id}
                    transform={`translate(${pt.x}, ${pt.y})`}
                    className="cursor-pointer"
                    onClick={() => setSelectedId(pt.id)}
                  >
                    {selected ? <circle r="20" fill={fill} opacity="0.22" /> : null}
                    <circle r={selected ? "11" : "8.5"} fill={fill} stroke="#FFFCF8" strokeWidth="2" />
                  </g>
                );
              })}
            </svg>
          </div>

          {activePoint ? (
            <div className="flex flex-col justify-between gap-3 rounded-xl border border-line bg-ivory/80 p-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-teal-deep">
                    {activePoint.isSample ? `${activePoint.id} · SAMPLE OVERLAY` : "LIVE INCIDENT"}
                  </span>
                  <Badge tone={activePoint.tone} className="text-xs">{activePoint.badgeText}</Badge>
                </div>
                <p className="mt-1 font-semibold text-navy">{activePoint.label}</p>
                <p className="text-xs text-ink-soft">{activePoint.sublabel}</p>
              </div>
              {activePoint.incident ? (
                <Button size="sm" variant="outline" onClick={() => setDrawerIncident(activePoint.incident ?? null)}>
                  Open incident drawer
                </Button>
              ) : null}
            </div>
          ) : null}
        </Card>

        <Card className="flex flex-col space-y-4 p-5 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <CardTitle>Visible markers ({points.length})</CardTitle>
            <span className="font-mono text-xs text-ink-soft">Synchronized list</span>
          </div>

          {points.length === 0 ? (
            <p className="text-sm text-ink-soft">All layers are toggled off. Enable at least one layer above.</p>
          ) : (
            <ul className="max-h-[26rem] space-y-2 overflow-y-auto pr-1">
              {points.map((pt) => {
                const selected = activePoint?.id === pt.id;
                return (
                  <li key={pt.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(pt.id)}
                      className={cn(
                        "w-full rounded-xl border p-3.5 text-left transition-colors",
                        selected ? "border-navy bg-ivory" : "border-line bg-paper hover:bg-ivory/60",
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-ink-soft">
                          {pt.isSample ? "Sample data" : "Live API"}
                        </span>
                        {pt.incident ? (
                          <div className="flex items-center gap-1.5">
                            <SeverityBadge severity={pt.incident.severity} />
                            <StatusBadge status={pt.incident.status} />
                          </div>
                        ) : (
                          <Badge tone={pt.tone} className="text-xs">{pt.badgeText}</Badge>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-navy">{pt.label}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-soft">
                        <MapPin className="size-3.5 text-teal-deep" aria-hidden />
                        {pt.sublabel}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>

      <IncidentDetailDrawer
        incident={drawerIncident}
        onClose={() => setDrawerIncident(null)}
        onUpdated={(updated) => {
          setIncidents((prev) => prev.map((item) => (item._id === updated._id ? updated : item)));
          setDrawerIncident(updated);
        }}
        onDeleted={(id) => {
          setIncidents((prev) => prev.filter((item) => item._id !== id));
          setDrawerIncident(null);
        }}
      />
    </div>
  );
}
