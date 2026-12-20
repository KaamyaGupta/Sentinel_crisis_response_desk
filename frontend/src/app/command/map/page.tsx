import { OperationsMapView } from "@/components/shared/operations-map-view";
import { Badge } from "@/components/ui/badge";
import { Card, CardText, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Command Map" };

const corridors = [
  {
    code: "COR-01",
    name: "Northern Embankment & Bridge Approaches",
    posture: "Managed watch (Sample)",
    tone: "amber" as const,
    detail: "Sample data · Priority emergency lane reserved for boat trailers and ambulance transfers.",
  },
  {
    code: "COR-02",
    name: "Ring Road Overpass — East Basin Link",
    posture: "Open heavy transport (Sample)",
    tone: "teal" as const,
    detail: "Sample data · Cleared for 10-tonne ration lorries and potable water tankers.",
  },
  {
    code: "COR-03",
    name: "South Transit Staging & Rail Spur",
    posture: "Reserve staging active (Sample)",
    tone: "navy" as const,
    detail: "Sample data · Inter-district relief stockpiles held at South Warehouse Bay B.",
  },
];

export default function CommandMapPage() {
  return (
    <div className="space-y-8">
      <OperationsMapView mode="command" />

      <section aria-labelledby="corridors-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="corridors-heading" className="text-xl font-semibold text-navy">
            Strategic supply corridors &amp; staging zones
          </h2>
          <Badge tone="amber" className="text-xs">Sample data</Badge>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {corridors.map((c) => (
            <Card key={c.code} className="space-y-2 p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-ink-soft">{c.code}</span>
                <Badge tone={c.tone} className="text-xs">{c.posture}</Badge>
              </div>
              <CardTitle>{c.name}</CardTitle>
              <CardText>{c.detail}</CardText>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
