import { PublicShell } from "@/components/layout/public-shell";
import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function AboutPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
        <PageHeader
          eyebrow="Public Information"
          title="About the platform"
          description="How our platform connects citizens, responders, command teams, and recovery coordinators."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        />
        <PlannedFeature
          title="Mission and governance details"
          description="Full overview of platform mission, coordination principles, and public accountability will be added in Phase E."
        />
      </div>
    </PublicShell>
  );
}
