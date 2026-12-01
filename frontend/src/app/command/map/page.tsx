import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function CommandMapPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Government Command"
        title="Command situation map"
        description="District-level overview of incident density, staging zones, and corridors."
      />
      <PlannedFeature
        title="Command map overview"
        description="Styled regional situation placeholder and sector summary will be built in Phase H."
      />
    </div>
  );
}
