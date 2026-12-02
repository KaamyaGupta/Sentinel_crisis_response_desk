import { Suspense } from "react";
import { PublicShell } from "@/components/layout/public-shell";
import { AuthForm } from "@/components/shared/auth-form";
import { PageHeader } from "@/components/shared/page-header";
import { LoadingState } from "@/components/ui/states";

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
        <Suspense fallback={<LoadingState label="Loading registration form" />}>
          <AuthForm mode="register" />
        </Suspense>
      </div>
    </PublicShell>
  );
}
