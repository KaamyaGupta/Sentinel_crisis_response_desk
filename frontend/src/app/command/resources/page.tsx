import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function CommandResourcesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Government Command"
        title="Strategic resources"
        description="Allocate state reserves, heavy equipment, and inter-district relief assets."
      />
      <PlannedFeature
        title="Resource allocation view"
        description="Reserve capacity bars and regional allocation tables will be built in Phase H."
      />
    </div>
  );
}
