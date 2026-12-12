import { Clock, Copy, ShieldCheck } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { PageHeader } from "@/components/shared/page-header";
import { WorkflowStepper } from "@/components/shared/workflow-stepper";
import { Button } from "@/components/ui/button";
import { Card, CardText, CardTitle } from "@/components/ui/card";

export const metadata = { title: "How it works" };

const guarantees = [
  {
    title: "No duplicate effort",
    detail: "Each incident has one record, so two teams are not sent to the same address while another waits.",
    icon: Copy,
  },
  {
    title: "Visible progress",
    detail: "The person who reported can see when their request moves from reported to in progress to resolved.",
    icon: Clock,
  },
  {
    title: "Reviewable decisions",
    detail: "Every status change is time-stamped so coordinators can learn from each response afterwards.",
    icon: ShieldCheck,
  },
];

export default function HowItWorksPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6 sm:py-16">
        <PageHeader
          eyebrow="Coordination flow"
          title="How a report becomes a response"
          description="Every request follows the same five stages. Select a stage to see who acts and what happens."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "How it works" }]}
        />

        <WorkflowStepper />

        <section aria-labelledby="guarantees-heading" className="space-y-6">
          <h2 id="guarantees-heading" className="text-2xl font-semibold text-navy">
            What this structure protects
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {guarantees.map((g) => {
              const Icon = g.icon;
              return (
                <Card key={g.title} className="p-6">
                  <span className="grid size-10 place-items-center rounded-lg bg-teal-soft text-teal-deep">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="mt-4">
                    <CardTitle>{g.title}</CardTitle>
                    <CardText>{g.detail}</CardText>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-ivory-deep/60 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-semibold text-navy">Ready to report or coordinate?</h2>
            <p className="mt-1 text-sm text-ink-soft">Create an account to submit requests and follow their progress.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button href="/citizen/sos" variant="danger" size="md">Open SOS intake</Button>
            <Button href="/register" variant="outline" size="md">Create account</Button>
          </div>
        </section>
      </div>
    </PublicShell>
  );
}
