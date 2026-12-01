import { PublicShell } from "@/components/layout/public-shell";
import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function ContactPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
        <PageHeader
          eyebrow="Get in Touch"
          title="Contact and coordination desk"
          description="Reach platform support or enquire about agency onboarding."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />
        <PlannedFeature
          title="Contact form"
          description="The validated contact and agency enquiry form will be built in Phase E."
        />
      </div>
    </PublicShell>
  );
}
