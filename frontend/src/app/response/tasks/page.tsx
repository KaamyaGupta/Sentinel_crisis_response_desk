import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function ResponseTasksPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Unified Response"
        title="Field tasks"
        description="Track assigned rescue, medical, and relief field tasks."
      />
      <PlannedFeature
        title="Task dispatch workspace"
        description="Task assignment table, status filtering, and detail drawer will be built in Phase G."
      />
    </div>
  );
}
