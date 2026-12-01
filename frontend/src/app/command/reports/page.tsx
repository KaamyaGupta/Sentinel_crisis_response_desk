import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function CommandReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Government Command"
        title="Command briefings & reports"
        description="Executive situation briefings, escalation summaries, and district status."
      />
      <PlannedFeature
        title="Executive briefings"
        description="Structured command reports and summary indicators will be built in Phase H."
      />
    </div>
  );
}
