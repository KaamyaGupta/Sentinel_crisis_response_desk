import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  LifeBuoy,
  Lock,
  MapPin,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { HomeHeroVisual } from "@/components/shared/home-hero-visual";
import { HomeSituationAndAlerts } from "@/components/shared/home-previews";
import { HomeEcosystemAndCapabilities } from "@/components/shared/home-sections";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const trustPillars = [
  {
    title: "Honest data labelling",
    detail:
      "Simulated previews and planning placeholders are explicitly marked Sample data — never presented as live verified alerts.",
    icon: CheckCircle2,
  },
  {
    title: "Authenticated operations",
    detail:
      "Incident reporting, triage updates, and workspace operations require verified JWT sessions against dedicated services.",
    icon: Lock,
  },
  {
    title: "Calm, accessible design",
    detail:
      "High-contrast typography, keyboard navigation, reduced-motion support, and mobile-first layouts built for stressful moments.",
    icon: ShieldCheck,
  },
];

export default function HomePage() {
  return (
    <PublicShell>
      {/* 1. Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-16 sm:pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Badge tone="teal" className="font-mono text-xs normal-case">
              Civic Emergency &amp; Coordination Platform
            </Badge>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance text-navy sm:text-5xl lg:leading-[1.12]">
              When it matters most, help should be easier to find.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
              One connected platform for emergency information, coordinated assistance and disaster response.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/citizen/sos" variant="secondary" size="lg">
                <LifeBuoy className="size-4" aria-hidden />
                Report an emergency
              </Button>
              <Button href="/how-it-works" variant="outline" size="lg">
                How coordination works
              </Button>
            </div>
            <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-line pt-6">
              <div>
                <dt className="font-mono text-xs text-ink-soft">WORKSPACES</dt>
                <dd className="mt-1 font-display text-xl font-semibold text-navy">4 connected</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-ink-soft">WORKFLOW</dt>
                <dd className="mt-1 font-display text-xl font-semibold text-navy">5 clear stages</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-ink-soft">HAZARD GUIDES</dt>
                <dd className="mt-1 font-display text-xl font-semibold text-navy">7 scenarios</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <HomeHeroVisual />
          </div>
        </div>
      </section>

      {/* 2. Emergency CTA Strip */}
      <section aria-label="Immediate emergency actions" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rounded-2xl border border-alert/30 bg-paper p-5 shadow-xs sm:p-6">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="flex items-start gap-3.5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-alert-soft text-alert-deep">
                <PhoneCall className="size-5" aria-hidden />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-semibold text-navy">
                    Need urgent assistance or safe shelter guidance right now?
                  </h2>
                  <Badge tone="alert" className="text-xs">
                    Emergency access
                  </Badge>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                  For immediate life-threatening danger, call national emergency helpline{" "}
                  <strong className="font-mono text-navy">112</strong> first. Use SOS intake to log field coordination requests.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <Button href="/citizen/sos" variant="danger" size="sm">
                Open SOS intake
              </Button>
              <Button href="/citizen/safe-places" variant="outline" size="sm">
                <MapPin className="size-4" aria-hidden />
                Safe places
              </Button>
              <Button href="/disasters" variant="ghost" size="sm">
                Safety steps
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Platform Introduction */}
      <section aria-labelledby="intro-heading" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="grid gap-8 rounded-2xl border border-line bg-ivory-deep/55 p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-wide text-teal-deep">WHY ONE PLATFORM</p>
            <h2 id="intro-heading" className="mt-2 text-3xl font-semibold tracking-tight text-navy">
              Clarity when phone lines, spreadsheets, and scattered channels break down
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-ink-soft lg:col-span-7">
            <p>
              During severe weather or infrastructure emergencies, residents struggle to find trustworthy guidance while response teams lose precious time reconciling duplicate messages across separate tools.
            </p>
            <p>
              This system brings public preparedness, citizen assistance requests, unified responder coordination, government command oversight, and post-disaster recovery onto a single, calm interface backed by dedicated authentication and incident microservices.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-deep hover:underline"
              >
                Learn about our coordination principles
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4–9. Situation, Alerts, Workflow, Ecosystem, Capabilities, Preparedness */}
      <HomeSituationAndAlerts />
      <HomeEcosystemAndCapabilities />

      {/* 10. Trust & Transparency */}
      <section aria-labelledby="trust-heading" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="rounded-2xl bg-navy p-6 text-ivory sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs tracking-wide text-teal-soft">TRUST &amp; TRANSPARENCY</p>
              <h2 id="trust-heading" className="mt-2 text-3xl font-semibold tracking-tight text-ivory">
                Designed for public trust, accuracy, and operational clarity
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                Emergency software must never exaggerate readiness or obscure what is live versus planned. Every screen clearly distinguishes verified records from illustrative guidance.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/register" size="md">
                  Create coordinator account
                </Button>
                <Button
                  href="/contact"
                  variant="outline"
                  size="md"
                  className="border-white/25 bg-transparent text-ivory hover:bg-white/10"
                >
                  Contact coordination desk
                </Button>
              </div>
            </div>

            <div className="grid gap-4 lg:col-span-7">
              {trustPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-3.5 rounded-xl border border-white/12 bg-white/6 p-4"
                  >
                    <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-teal/30 text-ivory">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-ivory">{pillar.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ivory/75">{pillar.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
