import { Activity, AlertTriangle, CheckCircle2, ShieldCheck } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";
import { SampleDataNotice } from "@/components/shared/sample-data-notice";
import { StatCard } from "@/components/shared/stat-card";
import { Badge, SeverityBadge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardText, CardTitle } from "@/components/ui/card";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/states";
import { Table, TBody, Td, Th, THead, Tr } from "@/components/ui/table";
import { Timeline } from "@/components/ui/timeline";
import { InteractivePreview } from "./interactive-preview";

const swatches = [
  { name: "Deep Navy", hex: "#172D46", className: "bg-navy text-ivory" },
  { name: "Warm Ivory", hex: "#F7F6F2", className: "bg-ivory text-navy border border-line" },
  { name: "Muted Teal", hex: "#477C78", className: "bg-teal text-white" },
  { name: "Amber", hex: "#D69B43", className: "bg-amber text-navy" },
  { name: "Alert Red", hex: "#B94D49", className: "bg-alert text-white" },
  { name: "Soft Grey", hex: "#E8ECEF", className: "bg-mist text-navy" },
];

export default function ComponentPreviewPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
        <PageHeader
          eyebrow="Temporary Dev Route · Remove in Phase J"
          title="Design System & Component Preview"
          description="Verification showcase for colour tokens, typography, UI primitives, and shared components."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Component preview" }]}
          actions={
            <>
              <Button href="/" variant="outline" size="sm">
                Back home
              </Button>
              <Badge tone="amber">Temporary /dev/components</Badge>
            </>
          }
        />

        <SampleDataNotice />

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-navy">Colours & Typography</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {swatches.map((swatch) => (
              <div key={swatch.name} className="surface overflow-hidden">
                <div className={`flex h-20 items-end p-3 font-mono text-xs ${swatch.className}`}>
                  {swatch.hex}
                </div>
                <p className="px-3 py-2.5 text-sm font-medium text-navy">{swatch.name}</p>
              </div>
            ))}
          </div>
          <Card className="space-y-2">
            <h3 className="text-2xl font-semibold text-navy">
              Plus Jakarta Sans Heading — Calm hierarchy
            </h3>
            <p className="text-base text-ink-soft">
              Inter body copy stays legible with generous spacing and calm contrast.
            </p>
            <p className="font-mono text-xs text-teal-deep">
              IBM Plex Mono · INC-2026-0412 · 2026-12-01 20:05 UTC+5:30
            </p>
          </Card>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-navy">Buttons, Badges & StatCards</h2>
          <Card className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button disabled>Disabled</Button>
              <Button size="sm" variant="outline">
                Small
              </Button>
              <Button size="lg">Large</Button>
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4">
              <Badge tone="neutral">Neutral</Badge>
              <Badge tone="teal">Teal</Badge>
              <Badge tone="amber">Amber</Badge>
              <Badge tone="alert">Alert</Badge>
              <Badge tone="navy">Navy</Badge>
              <SeverityBadge severity="low" />
              <SeverityBadge severity="medium" />
              <SeverityBadge severity="high" />
              <SeverityBadge severity="critical" />
              <StatusBadge status="reported" />
              <StatusBadge status="in-progress" />
              <StatusBadge status="resolved" />
              <StatusBadge status="closed" />
            </div>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Sample active incidents"
              value={12}
              hint="Sample data only"
              icon={Activity}
              tone="teal"
            />
            <StatCard
              label="Sample high priority"
              value={3}
              hint="Requires triage"
              icon={AlertTriangle}
              tone="amber"
            />
            <StatCard
              label="Sample critical"
              value={1}
              hint="Immediate attention"
              icon={ShieldCheck}
              tone="alert"
            />
            <StatCard
              label="Sample resolved"
              value={28}
              hint="Last 7 days"
              icon={CheckCircle2}
              tone="navy"
            />
          </div>
        </section>

        <InteractivePreview />

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-navy">Table, Timeline & Shared Panels</h2>
          <Table caption="Sample incident rows (Sample data)">
            <THead>
              <tr>
                <Th>ID</Th>
                <Th>Summary</Th>
                <Th>Severity</Th>
                <Th>Status</Th>
              </tr>
            </THead>
            <TBody>
              <Tr>
                <Td className="font-mono text-xs">SMP-101</Td>
                <Td>Waterline disruption in Ward 4 (Sample data)</Td>
                <Td>
                  <SeverityBadge severity="medium" />
                </Td>
                <Td>
                  <StatusBadge status="in-progress" />
                </Td>
              </Tr>
              <Tr>
                <Td className="font-mono text-xs">SMP-102</Td>
                <Td>Temporary shelter power check (Sample data)</Td>
                <Td>
                  <SeverityBadge severity="low" />
                </Td>
                <Td>
                  <StatusBadge status="resolved" />
                </Td>
              </Tr>
            </TBody>
          </Table>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardTitle>Activity Timeline</CardTitle>
              <div className="mt-4">
                <Timeline
                  items={[
                    {
                      title: "Sample report logged",
                      detail: "Submitted via intake preview",
                      time: "19:40",
                    },
                    {
                      title: "Sample verification completed",
                      detail: "Assigned to district coordinator",
                      time: "19:52",
                    },
                  ]}
                />
              </div>
            </Card>

            <PlannedFeature
              title="Planned feature preview"
              description="Workspaces not yet connected to a live backend module use this panel so every route and action communicates status honestly."
              items={[
                "Clearly describes upcoming capability",
                "Avoids dead or silent controls",
              ]}
            />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-navy">State Primitives</h2>
          <div className="grid gap-4 lg:grid-cols-3">
            <EmptyState
              title="No matching records"
              message="Clear or adjust filters to inspect other entries."
            />
            <LoadingState label="Loading sample records" />
            <ErrorState
              title="Unable to reach service"
              message="Please check your connection and try again."
            />
          </div>
        </section>
      </div>
    </PublicShell>
  );
}
