import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function RecoveryDamageAssessmentPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Recovery Workspace"
        title="Damage assessment"
        description="Survey housing, roads, schools, and local infrastructure impact."
      />
      <PlannedFeature
        title="Field assessment summaries"
        description="Sector damage assessment progress and survey tables will be built in Phase I."
      />
    </div>
  );
}
