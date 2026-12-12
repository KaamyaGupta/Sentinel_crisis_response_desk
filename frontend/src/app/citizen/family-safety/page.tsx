import { MapPin } from "lucide-react";
import { CitizenFamilySafetyView } from "@/components/shared/citizen-family-safety-view";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Family Safety" };

export default function CitizenFamilySafetyPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Citizen Portal"
        title="Family safety & check-in plan"
        description="Prepare an SMS check-in message, record agreed household meeting spots, and track family contacts locally on your device."
        actions={
          <Button href="/citizen/safe-places" variant="outline" size="sm">
            <MapPin className="size-4" aria-hidden />
            Safe places
          </Button>
        }
      />
      <CitizenFamilySafetyView />
    </div>
  );
}
