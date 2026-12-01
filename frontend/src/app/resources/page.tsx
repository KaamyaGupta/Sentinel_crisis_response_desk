import { PublicShell } from "@/components/layout/public-shell";
import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function ResourcesPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
        <PageHeader
          eyebrow="Preparedness Library"
          title="Emergency resources"
          description="Practical checklists, helpline references, and household readiness guides."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
        />
        <PlannedFeature
          title="Preparedness guides and checklists"
          description="Downloadable-style guidance and emergency kit instructions will be added in Phase E."
        />
      </div>
    </PublicShell>
  );
}
