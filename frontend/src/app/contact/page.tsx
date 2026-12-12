import { AlertTriangle, Building2, LifeBuoy, Phone } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { ContactForm } from "@/components/shared/contact-form";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardText, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
        <PageHeader
          eyebrow="Get in touch"
          title="Contact the coordination desk"
          description="Questions about onboarding your agency, using your account, or improving the platform."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />

        <div className="rounded-xl border border-alert/30 bg-alert-soft/50 p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2.5 text-sm text-navy">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-alert-deep" aria-hidden />
              <span>
                <strong>This form is not for emergencies.</strong> If someone is in danger, call 112 now or use SOS intake.
              </span>
            </p>
            <div className="flex shrink-0 gap-2">
              <Button href="tel:112" variant="danger" size="sm"><Phone className="size-4" aria-hidden />Call 112</Button>
              <Button href="/citizen/sos" variant="outline" size="sm"><LifeBuoy className="size-4" aria-hidden />SOS intake</Button>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
          <aside className="space-y-5 lg:col-span-4">
            <Card>
              <Building2 className="size-5 text-teal-deep" aria-hidden />
              <div className="mt-3">
                <CardTitle>Agencies and NGOs</CardTitle>
                <CardText>
                  Tell us your organisation&apos;s name, region, and the kind of support you provide: rescue, medical, shelter, food, or logistics.
                </CardText>
              </div>
            </Card>
            <Card>
              <CardTitle>Already have an account?</CardTitle>
              <CardText>Most account questions can be solved by signing in again or creating a new account.</CardText>
              <div className="mt-4 flex gap-2">
                <Button href="/login" variant="outline" size="sm">Sign in</Button>
                <Button href="/register" variant="ghost" size="sm">Register</Button>
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </PublicShell>
  );
}
