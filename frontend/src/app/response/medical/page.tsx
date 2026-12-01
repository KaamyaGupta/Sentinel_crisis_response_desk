import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function ResponseMedicalPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Unified Response"
        title="Medical & hospital support"
        description="Monitor emergency hospital capacity, triage posts, and ambulance availability."
      />
      <PlannedFeature
        title="Hospital directory and capacity bars"
        description="Hospital capacity table and visual capacity bars (clearly labelled sample data) will be built in Phase G."
      />
    </div>
  );
}
