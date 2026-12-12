import { Phone } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { HazardSection } from "@/components/shared/hazard-section";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { hazards } from "./hazards";

export const metadata = { title: "Disaster guides" };

export default function DisastersPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
        <PageHeader
          eyebrow="Hazard guidance"
          title="What to do, by type of disaster"
          description="Clear steps for before, during, and after seven common emergencies. Always follow instructions from local authorities first."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Disasters" }]}
          actions={
            <Button href="tel:112" variant="danger" size="sm">
              <Phone className="size-4" aria-hidden />
              Call 112
            </Button>
          }
        />

        <nav aria-label="Jump to hazard" className="sticky top-16 z-10 -mx-4 overflow-x-auto border-y border-line bg-ivory/95 px-4 py-3 backdrop-blur-sm sm:mx-0 sm:rounded-xl sm:border">
          <ul className="flex gap-2">
            {hazards.map((h) => {
              const Icon = h.icon;
              return (
                <li key={h.id} className="shrink-0">
                  <a
                    href={`#${h.id}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-paper px-3 py-2 text-sm text-navy hover:border-teal hover:text-teal-deep"
                  >
                    <Icon className="size-4" aria-hidden />
                    {h.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-8">
          {hazards.map((hazard, i) => (
            <HazardSection key={hazard.id} hazard={hazard} index={i} />
          ))}
        </div>

        <p className="text-sm text-ink-soft">
          This guidance is general. Your state disaster management authority may issue more specific instructions for your area.
        </p>
      </div>
    </PublicShell>
  );
}
