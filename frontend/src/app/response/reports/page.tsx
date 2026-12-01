import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function ResponseReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Unified Response"
        title="Field reports"
        description="Situation reports, shift summaries, and incident resolution logs."
      />
      <PlannedFeature
        title="Response situation reports"
        description="Structured incident and shift summary views will be built in Phase G."
      />
    </div>
  );
}
