import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function RecoveryAssistancePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Recovery Workspace"
        title="Household & community assistance"
        description="Coordinate housing grants, livelihood support, and community aid programmes."
      />
      <PlannedFeature
        title="Assistance programmes"
        description="Community support programme status and guidance will be built in Phase I."
      />
    </div>
  );
}
