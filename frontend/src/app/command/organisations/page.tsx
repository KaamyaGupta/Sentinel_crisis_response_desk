import { ResponseOrganisationsView } from "@/components/shared/response-organisations-view";
import { Badge } from "@/components/ui/badge";
import { Card, CardText, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Command Organisations" };

const liaisonDesks = [
  {
    desk: "DESK-01",
    name: "District Emergency Control Room (DEOC)",
    channel: "Primary command bridge · Sample",
    detail: "Sample data · Coordinates municipal wards, police traffic corridors, and shelter activation orders.",
  },
  {
    desk: "DESK-02",
    name: "Civil Defence & Engineering Mutual-Aid Desk",
    channel: "Heavy equipment & boats · Sample",
    detail: "Sample data · Handles structural shoring requests, flood boat trailers, and road-clearing machinery.",
  },
  {
    desk: "DESK-03",
    name: "Voluntary & NGO Relief Cluster Desk",
    channel: "Health, water & kitchens · Sample",
    detail: "Sample data · Prevents duplicate supply drops across community kitchens, medical NGOs, and shelters.",
  },
];

export default function CommandOrganisationsPage() {
  return (
    <div className="space-y-8">
      <ResponseOrganisationsView mode="command" />

      <section aria-labelledby="desks-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="desks-heading" className="text-xl font-semibold text-navy">
            Command liaison &amp; mutual-aid desks
          </h2>
          <Badge tone="amber" className="text-xs">Sample data</Badge>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {liaisonDesks.map((d) => (
            <Card key={d.desk} className="space-y-2 p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-teal-deep">{d.desk}</span>
                <Badge tone="neutral" className="text-xs normal-case">{d.channel}</Badge>
              </div>
              <CardTitle>{d.name}</CardTitle>
              <CardText>{d.detail}</CardText>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
