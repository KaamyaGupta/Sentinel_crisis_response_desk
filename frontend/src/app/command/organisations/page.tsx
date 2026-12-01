import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function CommandOrganisationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Government Command"
        title="Agencies & organisations"
        description="Coordinate government departments, defence liaison desks, and NGO partners."
      />
      <PlannedFeature
        title="Agency coordination roster"
        description="Multi-agency directory and command liaisons will be built in Phase H."
      />
    </div>
  );
}
