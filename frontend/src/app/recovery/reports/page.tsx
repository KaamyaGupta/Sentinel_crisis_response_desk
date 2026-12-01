import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function RecoveryReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Recovery Workspace"
        title="Recovery reports"
        description="Publish transparent recovery milestones and community progress updates."
      />
      <PlannedFeature
        title="Recovery summary reports"
        description="Outcome timelines and sector restoration reports will be built in Phase I."
      />
    </div>
  );
}
