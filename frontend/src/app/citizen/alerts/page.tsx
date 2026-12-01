import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function CitizenAlertsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Citizen Portal"
        title="Public alerts"
        description="Regional advisories, weather warnings, and official safety notices."
      />
      <PlannedFeature
        title="Alert feed"
        description="Structured emergency alert cards (clearly labelled as sample data until live feeds exist) will be built in Phase F."
      />
    </div>
  );
}
