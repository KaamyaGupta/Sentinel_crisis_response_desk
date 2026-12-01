import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function CitizenDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Citizen Portal"
        title="Citizen home"
        description="Quick access to emergency SOS, active requests, alerts, and nearby safe places."
      />
      <PlannedFeature
        title="Citizen overview"
        description="Quick SOS launch, active alert summary, and recent assistance requests will be built in Phase F."
      />
    </div>
  );
}
