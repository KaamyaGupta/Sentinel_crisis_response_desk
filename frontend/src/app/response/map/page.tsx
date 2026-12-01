import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function ResponseMapPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Unified Response"
        title="Operations map"
        description="Spatial overview of reported incidents, field teams, shelters, and medical posts."
      />
      <PlannedFeature
        title="Operations map placeholder & layer controls"
        description="Styled sector map panel with layer toggles and a synchronized side list will be built in Phase G."
      />
    </div>
  );
}
