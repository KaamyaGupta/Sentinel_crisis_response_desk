import { LifeBuoy } from "lucide-react";
import { CitizenRequestsView } from "@/components/shared/citizen-requests-view";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";

export const metadata = { title: "My Requests" };

export default function CitizenRequestsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Citizen Portal"
        title="My assistance requests"
        description="Follow the real-time verification and response status of emergency reports submitted from your account."
        actions={
          <Button href="/citizen/sos" variant="danger" size="sm">
            <LifeBuoy className="size-4" aria-hidden />
            New SOS request
          </Button>
        }
      />
      <CitizenRequestsView />
    </div>
  );
}
