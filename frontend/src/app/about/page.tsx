import {
  ArrowRight,
  Compass,
  Eye,
  HeartHandshake,
  Landmark,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardText, CardTitle } from "@/components/ui/card";

export const metadata = { title: "About" };

const principles = [
  {
    title: "People before process",
    detail: "Every screen is designed for someone who may be frightened, tired, or on a weak connection.",
    icon: HeartHandshake,
  },
  {
    title: "One shared record",
    detail: "Citizens, responders, and command work from the same incident record instead of copying messages between tools.",
    icon: Compass,
  },
  {
    title: "Honest about what is live",
    detail: "Illustrative content is always labelled Sample data. Planned features say so plainly instead of pretending to work.",
    icon: Eye,
  },
  {
    title: "Accountable by default",
    detail: "Status changes are visible and time-stamped so decisions can be reviewed after the emergency.",
    icon: Scale,
  },
];

const workspaces = [
  {
    name: "Citizen Portal",
    who: "Residents and households",
    does: "Request help, follow submitted requests, find safe places, and prepare a family plan.",
    icon: Users,
    tone: "teal" as const,
  },
  {
    name: "Unified Response",
    who: "Rescue, medical, hospitals, NGOs, relief, volunteers",
    does: "Triage incidents, assign tasks, track teams, supplies, and deliveries in one shared workspace.",
    icon: Compass,
    tone: "navy" as const,
  },
  {
    name: "Government Command",
    who: "District and state coordinators",
    does: "Oversee the incident queue, allocate strategic resources, and review the activity record.",
    icon: Landmark,
    tone: "amber" as const,
  },
  {
    name: "Recovery",
    who: "Recovery officers and community partners",
    does: "Assess damage, track restoration of services, and coordinate household assistance.",
    icon: ShieldCheck,
    tone: "teal" as const,
  },
];

const today = [
  { label: "Account registration and sign-in", state: "Live", tone: "teal" as const },
  { label: "Incident reporting and status tracking", state: "Live", tone: "teal" as const },
  { label: "Public preparedness guidance", state: "Live", tone: "teal" as const },
  { label: "Shelter, hospital, and resource directories", state: "Planned", tone: "neutral" as const },
  { label: "Official alert broadcasting", state: "Planned", tone: "neutral" as const },
];

export default function AboutPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        <PageHeader
          eyebrow="About the platform"
          title="A calmer way to coordinate help"
          description="We connect the people who need help with the people who provide it, using one clear, shared picture of what is happening."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        />

        <section className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 text-base leading-relaxed text-ink-soft lg:col-span-7">
            <h2 className="text-2xl font-semibold text-navy">Why this exists</h2>
            <p>
              In the first hours of a flood, cyclone, or earthquake, information arrives from everywhere at once: phone calls, messages, social posts, and walk-in reports. The same incident gets reported five times while another goes unheard.
            </p>
            <p>
              This platform gives every report a single home. It is verified once, routed to the right team, and tracked until it is resolved, so that residents know they were heard and responders spend their time responding.
            </p>
          </div>
          <Card className="space-y-4 lg:col-span-5">
            <CardTitle>What works today</CardTitle>
            <ul className="space-y-3">
              {today.map((item) => (
                <li key={item.label} className="flex items-center justify-between gap-3 border-b border-line pb-3 text-sm last:border-0 last:pb-0">
                  <span className="text-navy">{item.label}</span>
                  <Badge tone={item.tone} className="text-xs">{item.state}</Badge>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        <section aria-labelledby="principles-heading" className="space-y-6">
          <div>
            <p className="font-mono text-xs tracking-wide text-teal-deep">OUR PRINCIPLES</p>
            <h2 id="principles-heading" className="mt-2 text-2xl font-semibold text-navy">How we make decisions</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {principles.map((p) => {
              const Icon = p.icon;
              return (
                <Card key={p.title} className="flex gap-4 p-6">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-teal-soft text-teal-deep">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <CardTitle>{p.title}</CardTitle>
                    <CardText>{p.detail}</CardText>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="workspaces-heading" className="space-y-6">
          <div>
            <p className="font-mono text-xs tracking-wide text-teal-deep">WHO USES IT</p>
            <h2 id="workspaces-heading" className="mt-2 text-2xl font-semibold text-navy">Four workspaces, one record</h2>
          </div>
          <div className="surface divide-y divide-line">
            {workspaces.map((w) => {
              const Icon = w.icon;
              return (
                <div key={w.name} className="grid gap-3 p-5 sm:grid-cols-12 sm:items-center">
                  <div className="flex items-center gap-3 sm:col-span-4">
                    <span className="grid size-9 place-items-center rounded-lg bg-ivory-deep text-navy">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <div>
                      <p className="font-semibold text-navy">{w.name}</p>
                      <Badge tone={w.tone} className="mt-1 text-xs normal-case">{w.who}</Badge>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-soft sm:col-span-8">{w.does}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-navy p-6 text-ivory sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-semibold text-ivory">See how a report moves through the system</h2>
            <p className="mt-1 text-sm text-ivory/75">Five stages, from the first message to a closed case.</p>
          </div>
          <Button href="/how-it-works" size="md">
            How it works
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </section>
      </div>
    </PublicShell>
  );
}
