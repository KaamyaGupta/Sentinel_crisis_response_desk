import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function CitizenSafePlacesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Citizen Portal"
        title="Safe places & shelters"
        description="Locate emergency shelters, relief camps, and medical aid points."
      />
      <PlannedFeature
        title="Shelter directory"
        description="Sample shelter listings and distance guidance will be added in Phase F."
      />
    </div>
  );
}
