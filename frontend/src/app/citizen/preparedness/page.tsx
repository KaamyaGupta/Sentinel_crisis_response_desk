import { CloudSun } from "lucide-react";
import { CitizenPreparednessView } from "@/components/shared/citizen-preparedness-view";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Preparedness Checklist" };

export default function CitizenPreparednessPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Citizen Portal"
        title="72-hour emergency kit checklist"
        description="Tick off household essentials as you pack them and add specific items your family needs."
        actions={
          <Button href="/disasters" variant="outline" size="sm">
            <CloudSun className="size-4" aria-hidden />
            Hazard guides
          </Button>
        }
      />
      <CitizenPreparednessView />
    </div>
  );
}
