import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function CitizenFamilySafetyPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Citizen Portal"
        title="Family safety check-in"
        description="Share check-in status and keep emergency contacts organised."
      />
      <PlannedFeature
        title="Family check-in workspace"
        description="Household contact notes and check-in status tools will be built in Phase F."
      />
    </div>
  );
}
