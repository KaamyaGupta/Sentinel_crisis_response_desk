import { PageHeader } from "@/components/shared/page-header";
import { PlannedFeature } from "@/components/shared/planned-feature";

export default function ResponseDeliveriesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Unified Response"
        title="Relief deliveries"
        description="Track dispatch convoys, supply drops, and warehouse-to-shelter handoffs."
      />
      <PlannedFeature
        title="Delivery tracking table"
        description="Dispatch schedule and delivery status table will be built in Phase G."
      />
    </div>
  );
}
