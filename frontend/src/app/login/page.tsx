import { Suspense } from "react";
import { PublicShell } from "@/components/layout/public-shell";
import { AuthForm } from "@/components/shared/auth-form";
import { PageHeader } from "@/components/shared/page-header";
import { LoadingState } from "@/components/ui/states";

export default function LoginPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-xl space-y-8 px-4 py-12 sm:px-6">
        <PageHeader
          eyebrow="Account Access"
          title="Sign in"
          description="Access the Citizen, Unified Response, Government Command, and Recovery workspaces."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Sign in" }]}
        />
        <Suspense fallback={<LoadingState label="Loading sign-in form" />}>
          <AuthForm mode="login" />
        </Suspense>
      </div>
    </PublicShell>
  );
}
