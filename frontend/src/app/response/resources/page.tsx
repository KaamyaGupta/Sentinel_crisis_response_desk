import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function ResponseResourcesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Unified Response"
        title="Relief & resources"
        description="Track food, water, medical kits, shelter supplies, and equipment stockpiles."
      />
      <PlannedFeature
        title="Supply inventory table"
        description="Resource inventory tracking and allocation views will be built in Phase G."
      />
    </div>
  );
}
