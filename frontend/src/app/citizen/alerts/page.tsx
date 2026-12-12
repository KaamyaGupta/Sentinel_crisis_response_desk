import { BookOpen } from "lucide-react";
import { CitizenAlertsView } from "@/components/shared/citizen-alerts-view";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Public Alerts" };

export default function CitizenAlertsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Citizen Portal"
        title="Regional advisories & safety notices"
        description="Structured protective guidance organised by severity and hazard type."
        actions={
          <Button href="/disasters" variant="outline" size="sm">
            <BookOpen className="size-4" aria-hidden />
            Hazard guides
          </Button>
        }
      />
      <CitizenAlertsView />
    </div>
  );
}
