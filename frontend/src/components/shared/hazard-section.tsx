import { AlertTriangle } from "lucide-react";
import type { Hazard } from "@/app/disasters/hazards";

const phases = [
  { key: "before", label: "Before", dot: "bg-teal" },
  { key: "during", label: "During", dot: "bg-amber" },
  { key: "after", label: "After", dot: "bg-navy" },
] as const;

export function HazardSection({ hazard, index }: { hazard: Hazard; index: number }) {
  const Icon = hazard.icon;

  return (
    <section id={hazard.id} aria-labelledby={`${hazard.id}-heading`} className="scroll-mt-24 surface overflow-hidden">
      <div className="grid gap-6 border-b border-line p-6 sm:p-8 lg:grid-cols-12">
        <div className="flex items-start gap-4 lg:col-span-7">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-ivory">
            <Icon className="size-6" aria-hidden />
          </span>
          <div>
            <p className="font-mono text-xs text-teal-deep">HAZARD {String(index + 1).padStart(2, "0")}</p>
            <h2 id={`${hazard.id}-heading`} className="text-2xl font-semibold text-navy">{hazard.name}</h2>
            <p className="mt-2 text-base leading-relaxed text-ink-soft">{hazard.summary}</p>
          </div>
        </div>
        <div className="rounded-xl border border-amber/35 bg-amber-soft/50 p-4 lg:col-span-5">
          <p className="flex items-center gap-2 text-sm font-semibold text-navy">
            <AlertTriangle className="size-4 text-amber-deep" aria-hidden />
            Warning signs
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-ink">
            {hazard.warningSigns.map((sign) => (
              <li key={sign} className="flex gap-2">
                <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-amber-deep" />
                {sign}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
        {phases.map((phase) => (
          <div key={phase.key} className="p-6">
            <h3 className="flex items-center gap-2 font-mono text-xs tracking-wide text-navy">
              <span aria-hidden className={`size-2 rounded-full ${phase.dot}`} />
              {phase.label.toUpperCase()}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {hazard[phase.key].map((tip) => (
                <li key={tip} className="text-sm leading-relaxed text-ink">{tip}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
