import { ResponseReportsView } from "@/components/shared/response-reports-view";
import { Badge } from "@/components/ui/badge";
import { Card, CardText, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Command Reports" };

const escalationTiers = [
  {
    tier: "TIER 1",
    title: "Localised Ward Watch",
    tone: "teal" as const,
    detail: "Sample guideline · Routine municipal response and standby shelter readiness; 6-hour SitRep cycle.",
  },
  {
    tier: "TIER 2",
    title: "District Multi-Agency Mobilisation",
    tone: "amber" as const,
    detail: "Sample guideline · Unified Response tasking active across medical, SAR, and NGO relief clusters; 2-hour SitRep cycle.",
  },
  {
    tier: "TIER 3",
    title: "State Reserve & Mutual-Aid Escalation",
    tone: "alert" as const,
    detail: "Sample guideline · Inter-district reserve pools and priority hospital corridors activated under Command oversight.",
  },
];

export default function CommandReportsPage() {
  return (
    <div className="space-y-8">
      <ResponseReportsView mode="command" />

      <section aria-labelledby="tiers-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="tiers-heading" className="text-xl font-semibold text-navy">
            Command escalation posture reference
          </h2>
          <Badge tone="amber" className="text-xs">Sample data</Badge>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {escalationTiers.map((t) => (
            <Card key={t.tier} className="space-y-2 p-5">
              <div className="flex items-center justify-between">
                <Badge tone={t.tone}>{t.tier}</Badge>
                <span className="font-mono text-xs text-ink-soft">Sample protocol</span>
              </div>
              <CardTitle>{t.title}</CardTitle>
              <CardText>{t.detail}</CardText>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
