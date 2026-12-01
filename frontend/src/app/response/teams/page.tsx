import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function ResponseTeamsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Unified Response"
        title="Field teams & volunteers"
        description="Coordinate search-and-rescue squads, volunteer groups, and shift readiness."
      />
      <PlannedFeature
        title="Team roster and deployment table"
        description="Team availability, sector assignments, and detail drawer will be built in Phase G."
      />
    </div>
  );
}
