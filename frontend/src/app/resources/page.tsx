import Link from "next/link";
import {
  Backpack,
  BatteryCharging,
  CloudSun,
  Droplets,
  FileText,
  HeartPulse,
  Phone,
  Radio,
  Shirt,
  Users,
  Utensils,
} from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardText, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Resources" };

const kit = [
  { item: "Drinking water", detail: "About 3 litres per person per day, for at least 3 days", icon: Droplets },
  { item: "Ready-to-eat food", detail: "Non-perishable food that needs no cooking", icon: Utensils },
  { item: "Medicines & first aid", detail: "A week of regular medicines, plus a basic first-aid kit", icon: HeartPulse },
  { item: "Documents", detail: "Copies of ID, insurance, and medical records in a waterproof pouch", icon: FileText },
  { item: "Light & power", detail: "Torch, spare batteries, and a charged power bank", icon: BatteryCharging },
  { item: "Battery radio", detail: "To follow official announcements if mobile networks fail", icon: Radio },
  { item: "Clothing", detail: "A change of clothes, rain cover, and sturdy footwear", icon: Shirt },
  { item: "Family list", detail: "Written phone numbers in case your phone is lost or dead", icon: Users },
];

const helplines = [
  { number: "112", label: "National emergency number", note: "Police, fire, and ambulance" },
  { number: "100", label: "Police", note: "" },
  { number: "101", label: "Fire", note: "" },
  { number: "108", label: "Ambulance", note: "Available in most states" },
];

const plan = [
  { step: "Agree two meeting points", detail: "One near home, one outside your neighbourhood in case you cannot return." },
  { step: "Choose an out-of-area contact", detail: "Local lines get busy. A relative in another city can relay messages." },
  { step: "Know your nearest shelter", detail: "Find the closest school, community hall, or designated relief centre in advance." },
  { step: "Plan for those who need help", detail: "Older relatives, young children, people with disabilities, and pets." },
];

export default function ResourcesPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        <PageHeader
          eyebrow="Preparedness library"
          title="Get ready before you need to"
          description="Practical steps any household can take today. No account needed."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
          actions={<Button href="/disasters" variant="outline" size="sm"><CloudSun className="size-4" aria-hidden />Hazard guides</Button>}
        />

        <section aria-labelledby="helplines-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="helplines-heading" className="text-2xl font-semibold text-navy">Emergency numbers (India)</h2>
            <Badge tone="neutral" className="text-xs normal-case">Confirm local numbers with your state authority</Badge>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {helplines.map((h) => (
              <a
                key={h.number}
                href={`tel:${h.number}`}
                className="surface group flex items-center gap-4 p-5 hover:border-teal"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-navy text-ivory group-hover:bg-teal">
                  <Phone className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-mono text-2xl font-semibold text-navy">{h.number}</span>
                  <span className="block text-sm text-navy">{h.label}</span>
                  {h.note ? <span className="block text-xs text-ink-soft">{h.note}</span> : null}
                </span>
              </a>
            ))}
          </div>
        </section>

        <section aria-labelledby="kit-heading" className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-lg bg-amber-soft text-amber-deep">
              <Backpack className="size-5" aria-hidden />
            </span>
            <div>
              <h2 id="kit-heading" className="text-2xl font-semibold text-navy">72-hour emergency kit</h2>
              <p className="text-sm text-ink-soft">Keep it in one bag, near the door, checked every six months.</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {kit.map((k) => {
              const Icon = k.icon;
              return (
                <Card key={k.item} className="p-5">
                  <Icon className="size-5 text-teal-deep" aria-hidden />
                  <h3 className="mt-3 text-base font-semibold text-navy">{k.item}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{k.detail}</p>
                </Card>
              );
            })}
          </div>
          <p className="text-sm text-ink-soft">
            Signed-in citizens can tick off items in the{" "}
            <Link href="/citizen/preparedness" className="font-medium text-teal-deep hover:underline">interactive checklist</Link>.
          </p>
        </section>

        <section aria-labelledby="plan-heading" className="grid gap-8 rounded-2xl border border-line bg-ivory-deep/55 p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-wide text-teal-deep">FAMILY PLAN</p>
            <h2 id="plan-heading" className="mt-2 text-2xl font-semibold text-navy">Decide together, before it happens</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              A ten-minute conversation now saves hours of searching later.
            </p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {plan.map((p, i) => (
              <li key={p.step} className="rounded-xl border border-line bg-paper p-5">
                <span className="font-mono text-xs text-teal-deep">0{i + 1}</span>
                <CardTitle>{p.step}</CardTitle>
                <CardText>{p.detail}</CardText>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </PublicShell>
  );
}
