"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Compass,
  LifeBuoy,
  SearchCheck,
  Truck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const stages = [
  {
    id: "report",
    name: "Report",
    icon: LifeBuoy,
    who: "Citizen or field coordinator",
    where: "Citizen Portal · SOS",
    summary: "Someone describes what is happening, where, and how serious it is.",
    steps: [
      "Choose a category and describe the situation in plain words",
      "Add a location, typed or from your device",
      "Select a severity: low, medium, high, or critical",
    ],
    status: "reported",
  },
  {
    id: "verify",
    name: "Verify",
    icon: SearchCheck,
    who: "Triage desk",
    where: "Unified Response · Incidents",
    summary: "Reports are checked, duplicates are merged, and severity is confirmed.",
    steps: [
      "Review the report details and reporter information",
      "Compare against nearby open incidents",
      "Confirm or adjust severity before routing",
    ],
    status: "reported",
  },
  {
    id: "coordinate",
    name: "Coordinate",
    icon: Compass,
    who: "Response leads and command",
    where: "Unified Response · Command Centre",
    summary: "The right teams, supplies, and partners are matched to the incident.",
    steps: [
      "Assign rescue, medical, or relief teams",
      "Reserve supplies and plan the delivery route",
      "Notify partner organisations where needed",
    ],
    status: "in-progress",
  },
  {
    id: "respond",
    name: "Respond",
    icon: Truck,
    who: "Field teams",
    where: "Unified Response · Tasks",
    summary: "Teams act on the ground and update status as work progresses.",
    steps: [
      "Teams arrive and assess on site",
      "Status is updated as work progresses",
      "Escalate if more help is needed",
    ],
    status: "in-progress",
  },
  {
    id: "resolve",
    name: "Resolve",
    icon: CheckCircle2,
    who: "Response leads",
    where: "Unified Response · Recovery",
    summary: "The case is closed transparently and long-term needs move to recovery.",
    steps: [
      "Mark the incident resolved, then closed",
      "Record the outcome for later review",
      "Hand over rebuilding needs to the Recovery workspace",
    ],
    status: "resolved",
  },
];

export function WorkflowStepper() {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  const Icon = stage.icon;

  return (
    <div className="space-y-6">
      <ol className="grid grid-cols-5 gap-1.5 sm:gap-3" aria-label="Coordination stages">
        {stages.map((s, i) => {
          const StepIcon = s.icon;
          const done = i < active;
          const current = i === active;
          return (
            <li key={s.id} className="relative">
              {i < stages.length - 1 ? (
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-6 left-1/2 hidden h-0.5 w-full sm:block",
                    i < active ? "bg-teal" : "bg-line",
                  )}
                />
              ) : null}
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={current ? "step" : undefined}
                className="relative flex w-full flex-col items-center gap-2 rounded-lg py-1 text-center"
              >
                <span
                  className={cn(
                    "grid size-12 place-items-center rounded-full border-2 transition-colors",
                    current && "border-navy bg-navy text-ivory",
                    done && "border-teal bg-teal-soft text-teal-deep",
                    !current && !done && "border-line bg-paper text-ink-soft",
                  )}
                >
                  <StepIcon className="size-5" aria-hidden />
                </span>
                <span className="font-mono text-xs text-ink-soft">0{i + 1}</span>
                <span className={cn("text-xs font-semibold sm:text-sm", current ? "text-navy" : "text-ink-soft")}>
                  {s.name}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="surface grid gap-6 p-6 sm:p-8 lg:grid-cols-12" aria-live="polite">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-navy text-ivory">
              <Icon className="size-5" aria-hidden />
            </span>
            <div>
              <p className="font-mono text-xs text-teal-deep">STAGE 0{active + 1} OF 05</p>
              <h2 className="text-2xl font-semibold text-navy">{stage.name}</h2>
            </div>
          </div>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">{stage.summary}</p>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between gap-3 border-b border-line pb-2">
              <dt className="text-ink-soft">Who acts</dt>
              <dd className="font-medium text-navy">{stage.who}</dd>
            </div>
            <div className="flex justify-between gap-3 border-b border-line pb-2">
              <dt className="text-ink-soft">Where</dt>
              <dd className="font-medium text-navy">{stage.where}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-soft">Incident status</dt>
              <dd>
                <Badge tone={stage.status === "resolved" ? "teal" : stage.status === "in-progress" ? "amber" : "neutral"} className="font-mono text-xs normal-case">
                  {stage.status}
                </Badge>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <h3 className="font-mono text-xs tracking-wide text-navy">WHAT HAPPENS</h3>
          <ol className="mt-3 space-y-3">
            {stage.steps.map((step, i) => (
              <li key={step} className="flex gap-3 rounded-xl border border-line bg-ivory/70 p-4">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-teal-soft font-mono text-xs text-teal-deep">
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed text-navy">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex justify-between gap-3">
            <Button variant="outline" size="sm" disabled={active === 0} onClick={() => setActive((v) => v - 1)}>
              <ChevronLeft className="size-4" aria-hidden />
              Previous
            </Button>
            <Button variant="secondary" size="sm" disabled={active === stages.length - 1} onClick={() => setActive((v) => v + 1)}>
              Next stage
              <ChevronRight className="size-4" aria-hidden />
            </Button>
          </div>
        </div>
      </div>

      <p className="flex items-center gap-2 text-sm text-ink-soft">
        <ClipboardList className="size-4 text-teal-deep" aria-hidden />
        Status values match the incident service exactly: reported, in-progress, resolved, closed.
      </p>
    </div>
  );
}
