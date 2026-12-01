import { PublicShell } from "@/components/layout/public-shell";
import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function DisastersPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
        <PageHeader
          eyebrow="Hazard Guidance"
          title="Disaster preparedness by hazard"
          description="Clear safety guidance before, during, and after major emergencies."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Disasters" }]}
        />
        <PlannedFeature
          title="Hazard-specific guidance"
          description="Floods, earthquakes, cyclones, landslides, wildfires, heatwaves, and industrial emergency guides will be built in Phase E."
        />
      </div>
    </PublicShell>
  );
}
