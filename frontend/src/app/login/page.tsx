import { PublicShell } from "@/components/layout/public-shell";
import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function LoginPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-xl space-y-8 px-4 py-12 sm:px-6">
        <PageHeader
          eyebrow="Account Access"
          title="Sign in"
          description="Access the Citizen, Response, Command, and Recovery workspaces."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Sign in" }]}
        />
        <PlannedFeature
          title="Authentication form"
          description="Sign-in connected to the auth service (/api/auth/login) will be wired in Phase D."
        />
      </div>
    </PublicShell>
  );
}
