import { BatteryCharging, MapPin, Phone, ShieldCheck } from "lucide-react";
import { CitizenSosForm } from "@/components/shared/citizen-sos-form";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardText, CardTitle } from "@/components/ui/card";

export const metadata = { title: "SOS Request" };

const guidance = [
  {
    title: "Life in immediate danger?",
    detail: "Dial 112 immediately for police, fire, or ambulance dispatch before filling out any web form.",
    icon: Phone,
  },
  {
    title: "Share clear landmarks",
    detail: "Tap Use my location for GPS coordinates, then add a nearby school, bridge, or ward number.",
    icon: MapPin,
  },
  {
    title: "Conserve battery",
    detail: "Lower screen brightness and close background apps after submitting so responders can reach you.",
    icon: BatteryCharging,
  },
  {
    title: "What happens next",
    detail: "Your request enters the Unified Response queue as Reported, then updates to In progress and Resolved.",
    icon: ShieldCheck,
  },
];

export default function CitizenSosPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Emergency Intake"
        title="Request emergency assistance"
        description="Choose a category, share your location, and send your request directly to response coordinators."
        actions={
          <>
            <Button href="tel:112" variant="danger" size="sm">
              <Phone className="size-4" aria-hidden />
              Call 112
            </Button>
            <Button href="/citizen/requests" variant="outline" size="sm">
              My requests
            </Button>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <CitizenSosForm />
        </div>

        <aside className="space-y-4 lg:col-span-4" aria-label="Submission guidance">
          <h2 className="font-mono text-xs tracking-wide text-teal-deep">SUBMISSION GUIDANCE</h2>
          {guidance.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="p-4">
                <div className="flex items-start gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-ivory-deep text-navy">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <div>
                    <CardTitle>{item.title}</CardTitle>
                    <CardText>{item.detail}</CardText>
                  </div>
                </div>
              </Card>
            );
          })}
        </aside>
      </div>
    </div>
  );
}
