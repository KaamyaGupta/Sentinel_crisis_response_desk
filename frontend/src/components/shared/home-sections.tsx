import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  CloudSun,
  Compass,
  HeartHandshake,
  HeartPulse,
  Landmark,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardText, CardTitle } from "@/components/ui/card";

const workflowSteps = [
  { step: "01", name: "Report", summary: "Citizens or field coordinators log an incident with location, category, and urgency." },
  { step: "02", name: "Verify", summary: "Triage desks review incoming reports, remove duplicates, and confirm severity." },
  { step: "03", name: "Coordinate", summary: "Command and Unified Response align rescue, medical, NGO, and supply priorities." },
  { step: "04", name: "Respond", summary: "Field teams, ambulances, shelters, and relief convoys execute tracked actions." },
  { step: "05", name: "Resolve", summary: "Cases close transparently and transition into infrastructure and household recovery." },
];

const ecosystem = [
  {
    badge: "Citizens & Households",
    tone: "teal" as const,
    title: "Citizen Portal",
    href: "/citizen/dashboard",
    icon: Users,
    description:
      "Request emergency SOS assistance, track submitted reports, check safe shelters, and maintain family readiness checklists.",
  },
  {
    badge: "Unified Field Workspace",
    tone: "navy" as const,
    title: "Unified Response Operations",
    href: "/response/dashboard",
    icon: Compass,
    description:
      "One shared workspace uniting search-and-rescue, medical & hospital support, NGOs, relief supplies, deliveries, and volunteers.",
  },
  {
    badge: "District & State Oversight",
    tone: "amber" as const,
    title: "Government Command Centre",
    href: "/command/dashboard",
    icon: Landmark,
    description:
      "Strategic incident queue, multi-agency coordination, regional reserve allocation, and chronological command activity logs.",
  },
  {
    badge: "Post-Incident Rebuilding",
    tone: "teal" as const,
    title: "Community Recovery",
    href: "/recovery/dashboard",
    icon: HeartHandshake,
    description:
      "Follow damage assessments, water and power restoration milestones, and household assistance programmes.",
  },
];

const capabilities = [
  {
    title: "Structured incident intake",
    description: "Capture clear titles, locations, descriptions, and severity levels so field coordinators can act without guesswork.",
    icon: ClipboardCheck,
  },
  {
    title: "Unified response workspace",
    description: "Rescue squads, medical teams, hospitals, NGOs, volunteers, and relief logistics coordinate from one shared sidebar.",
    icon: Layers,
  },
  {
    title: "Severity-led triage",
    description: "Prioritise critical and high-severity reports while tracking every case from reported through in-progress to resolved.",
    icon: Activity,
  },
  {
    title: "Medical & shelter readiness",
    description: "Organise hospital capacity views, relief inventories, and safe shelter directories in calm, readable layouts.",
    icon: HeartPulse,
  },
  {
    title: "Command-level accountability",
    description: "Provide district leadership with a clean incident queue, regional resource overview, and chronological activity log.",
    icon: ShieldCheck,
  },
  {
    title: "Long-term recovery continuity",
    description: "Carry communities past immediate response with damage assessments, utility restoration milestones, and aid tracking.",
    icon: Sparkles,
  },
];

const preparednessCards = [
  {
    tag: "Household Kit",
    title: "72-hour emergency essentials",
    description: "Drinking water, essential medications, torches, copies of ID documents, and battery power ready in one grab bag.",
    href: "/resources",
    cta: "Read kit checklist",
    icon: BookOpen,
  },
  {
    tag: "Seven Hazards",
    title: "Action guides by disaster type",
    description: "Clear before, during, and after steps for floods, earthquakes, cyclones, landslides, wildfires, heatwaves, and industrial incidents.",
    href: "/disasters",
    cta: "Browse hazard guides",
    icon: CloudSun,
  },
  {
    tag: "Family Plan",
    title: "Household check-in & meeting points",
    description: "Agree on primary shelter locations, out-of-district emergency contacts, and special medical needs before networks congest.",
    href: "/citizen/preparedness",
    cta: "Open readiness tools",
    icon: Users,
  },
];

export function HomeEcosystemAndCapabilities() {
  return (
    <>
      <div className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 sm:py-20">
        <section aria-labelledby="workflow-heading" className="space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-wide text-teal-deep">HOW IT WORKS</p>
              <h2 id="workflow-heading" className="mt-2 text-3xl font-semibold tracking-tight text-navy">
                Five accountable stages from first report to recovery
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                Every emergency report follows a predictable path so citizens know they were heard and responders avoid duplicate effort.
              </p>
            </div>
            <Button href="/how-it-works" variant="outline" size="sm">
              Explore full workflow
            </Button>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {workflowSteps.map((item) => (
              <li key={item.step} className="surface flex flex-col justify-between p-5">
                <div>
                  <span className="inline-flex rounded-md bg-navy px-2 py-1 font-mono text-xs text-ivory">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-navy">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="ecosystem-heading" className="space-y-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-teal-deep">STAKEHOLDER ECOSYSTEM</p>
            <h2 id="ecosystem-heading" className="mt-2 text-3xl font-semibold tracking-tight text-navy">
              Four focused workspaces on one shared backbone
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Instead of scattering responders across disconnected portals, every participant works from role-appropriate views backed by the same incident record.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {ecosystem.map((workspace) => {
              const Icon = workspace.icon;
              return (
                <Card key={workspace.title} className="flex flex-col justify-between gap-5 p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <Badge tone={workspace.tone}>{workspace.badge}</Badge>
                      <span className="grid size-10 place-items-center rounded-lg bg-ivory-deep text-navy">
                        <Icon className="size-5" aria-hidden />
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-navy">{workspace.title}</h3>
                    <CardText>{workspace.description}</CardText>
                  </div>
                  <div>
                    <Link
                      href={workspace.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-deep hover:underline"
                    >
                      Enter {workspace.title}
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      </div>

      <section aria-labelledby="capabilities-heading" className="border-t border-line bg-paper/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-teal-deep">KEY CAPABILITIES</p>
            <h2 id="capabilities-heading" className="mt-2 text-3xl font-semibold tracking-tight text-navy">
              Built for calm coordination across every phase of an emergency
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="p-6">
                  <span className="grid size-10 place-items-center rounded-lg bg-teal-soft text-teal-deep">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="mt-4">
                    <CardTitle>{item.title}</CardTitle>
                    <CardText>{item.description}</CardText>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="preparedness-heading" className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-teal-deep">PREPAREDNESS RESOURCES</p>
            <h2 id="preparedness-heading" className="mt-2 text-3xl font-semibold tracking-tight text-navy">
              Practical readiness before an emergency begins
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Clear household checklists and hazard guides accessible without signing in.
            </p>
          </div>
          <Button href="/resources" variant="outline" size="sm">
            View all resources
          </Button>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {preparednessCards.map((card) => {
            const Icon = card.icon;
            return (
              <Card key={card.title} className="flex flex-col justify-between gap-5 p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="neutral">{card.tag}</Badge>
                    <Icon className="size-4 text-teal-deep" aria-hidden />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-navy">{card.title}</h3>
                  <CardText>{card.description}</CardText>
                </div>
                <Link
                  href={card.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-deep hover:underline"
                >
                  {card.cta}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Card>
            );
          })}
        </div>
      </section>
    </>
  );
}
