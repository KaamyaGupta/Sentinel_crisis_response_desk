import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function RecoveryRestorationPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Recovery Workspace"
        title="Service restoration"
        description="Monitor water, power, telecoms, and road reconnection milestones."
      />
      <PlannedFeature
        title="Utility & access restoration progress"
        description="Restoration progress bars and neighbourhood timelines will be built in Phase I."
      />
    </div>
  );
}
