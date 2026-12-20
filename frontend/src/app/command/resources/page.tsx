import { ResponseResourcesView } from "@/components/shared/response-resources-view";
import { Badge } from "@/components/ui/badge";
import { Card, CardText, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Command Resources" };

const statePools = [
  {
    code: "POOL-A",
    title: "State Buffer Ration & Water Reserve",
    level: "84% stocked (Sample)",
    pct: "w-[84%]",
    bar: "bg-teal",
    note: "Sample data · Held for cross-district surge replenishment within 6 hours.",
  },
  {
    code: "POOL-B",
    title: "Heavy Dewatering Pump & Generator Pool",
    level: "62% uncommitted (Sample)",
    pct: "w-[62%]",
    bar: "bg-amber",
    note: "Sample data · High-capacity mobile pumps staged at Municipal Engineering Yard.",
  },
  {
    code: "POOL-C",
    title: "Emergency Trauma & Cold-Chain Kits",
    level: "79% stocked (Sample)",
    pct: "w-[79%]",
    bar: "bg-navy",
    note: "Sample data · Prioritised for district hospitals and shelter triage annexes.",
  },
];

export default function CommandResourcesPage() {
  return (
    <div className="space-y-8">
      <ResponseResourcesView mode="command" />

      <section aria-labelledby="pools-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="pools-heading" className="text-xl font-semibold text-navy">
            Inter-district strategic reserve pools
          </h2>
          <Badge tone="amber" className="text-xs">Sample data</Badge>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {statePools.map((pool) => (
            <Card key={pool.code} className="space-y-3 p-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-ink-soft">{pool.code}</span>
                <span className="font-mono font-medium text-navy">{pool.level}</span>
              </div>
              <CardTitle>{pool.title}</CardTitle>
              <div className="h-2 w-full overflow-hidden rounded-full bg-mist">
                <div className={`h-full rounded-full ${pool.bar} ${pool.pct}`} />
              </div>
              <CardText>{pool.note}</CardText>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
