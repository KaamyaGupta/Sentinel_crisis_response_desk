import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function CitizenSosPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Emergency Request"
        title="SOS & emergency intake"
        description="Send an urgent assistance request with your category and current location."
      />
      <PlannedFeature
        title="SOS submission flow"
        description="Category selector, browser geolocation lookup, and real incident submission will be connected in Phase F."
      />
    </div>
  );
}
