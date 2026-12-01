import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function ResponseIncidentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Unified Response"
        title="Incidents"
        description="Review, triage, update status, and coordinate incoming disaster reports."
      />
      <PlannedFeature
        title="Incident management table and detail drawer"
        description="Live incident list, filters, creation modal, status updates, and detail panel wired to the incident service will be built in Phase G."
      />
    </div>
  );
}
