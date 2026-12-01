import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function RecoveryDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Recovery Workspace"
        title="Community recovery overview"
        description="Track damage surveys, essential service restoration, and household assistance."
      />
      <PlannedFeature
        title="Recovery milestones"
        description="Progress bars and community recovery timelines will be built in Phase I."
      />
    </div>
  );
}
