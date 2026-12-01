import { PublicShell } from "@/components/layout/public-shell";
import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function RegisterPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-xl space-y-8 px-4 py-12 sm:px-6">
        <PageHeader
          eyebrow="Account Registration"
          title="Create account"
          description="Register to report incidents and coordinate emergency assistance."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Create account" }]}
        />
        <PlannedFeature
          title="Registration form"
          description="Account creation connected to the auth service (/api/auth/signup) will be wired in Phase D."
        />
      </div>
    </PublicShell>
  );
}
