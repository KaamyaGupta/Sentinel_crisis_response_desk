import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function CitizenPreparednessPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Citizen Portal"
        title="Preparedness checklist"
        description="Prepare essential documents, water, medical supplies, and evacuation plans."
      />
      <PlannedFeature
        title="Interactive emergency-kit checklist"
        description="An interactive local preparedness checklist will be built in Phase F."
      />
    </div>
  );
}
