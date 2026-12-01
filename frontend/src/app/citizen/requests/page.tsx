import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function CitizenRequestsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Citizen Portal"
        title="My requests"
        description="Track assistance requests and incident reports you have submitted."
      />
      <PlannedFeature
        title="Personal request tracker"
        description="Live request history filtered from the incident service will be built in Phase F."
      />
    </div>
  );
}
