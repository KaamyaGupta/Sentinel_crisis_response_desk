import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function CommandDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Government Command"
        title="Command centre dashboard"
        description="Strategic overview of active incidents, district readiness, and multi-agency coordination."
      />
      <PlannedFeature
        title="Command overview"
        description="Incident queue, central KPI summary, and contextual details panel will be built in Phase H."
      />
    </div>
  );
}
