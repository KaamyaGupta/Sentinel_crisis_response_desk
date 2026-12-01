import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function ResponseOrganisationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Unified Response"
        title="Partner organisations"
        description="NGOs, civic bodies, and volunteer agencies participating in field operations."
      />
      <PlannedFeature
        title="Organisation directory"
        description="Partner directory, sector coverage, and coordination contacts will be built in Phase G."
      />
    </div>
  );
}
