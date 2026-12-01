import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function CommandIncidentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Government Command"
        title="Central incident command"
        description="Filter, inspect, and coordinate incident priorities across districts."
      />
      <PlannedFeature
        title="Command incident queue"
        description="Central incident filters and contextual detail drawer reusing response incident components will be built in Phase H."
      />
    </div>
  );
}
