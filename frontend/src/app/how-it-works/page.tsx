import { PublicShell } from "@/components/layout/public-shell";
import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function HowItWorksPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
        <PageHeader
          eyebrow="Coordination Flow"
          title="How it works"
          description="From incident reporting and verification to coordinated field response and resolution."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "How it works" }]}
        />
        <PlannedFeature
          title="End-to-end workflow walkthrough"
          description="The visual stepper (Report, Verify, Coordinate, Respond, Resolve) will be built in Phase E."
        />
      </div>
    </PublicShell>
  );
}
