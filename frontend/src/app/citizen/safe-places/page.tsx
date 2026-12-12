import { BookOpen } from "lucide-react";
import { CitizenSafePlacesView } from "@/components/shared/citizen-safe-places-view";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Safe Places" };

export default function CitizenSafePlacesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Citizen Portal"
        title="Safe places, shelters & aid points"
        description="Explore illustrative shelter facilities, triage posts, and clean water distribution points."
        actions={
          <Button href="/citizen/preparedness" variant="outline" size="sm">
            <BookOpen className="size-4" aria-hidden />
            Emergency kit
          </Button>
        }
      />
      <CitizenSafePlacesView />
    </div>
  );
}
