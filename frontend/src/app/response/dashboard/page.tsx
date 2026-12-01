import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function ResponseDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Unified Response"
        title="Response operations dashboard"
        description="Combined coordination view for rescue, medical, NGOs, relief supplies, and field teams."
      />
      <PlannedFeature
        title="Unified operations overview"
        description="Live incident summary cards, priority queue, and field coordination panels will be built in Phase G."
      />
    </div>
  );
}
