import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function CommandActivityPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Government Command"
        title="Command activity log"
        description="Chronological record of incident reports, status changes, and command actions."
      />
      <PlannedFeature
        title="Chronological activity timeline"
        description="Activity feed using the shared Timeline component will be built in Phase H."
      />
    </div>
  );
}
