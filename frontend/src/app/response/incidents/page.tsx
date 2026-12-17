import { IncidentsWorkspace } from "@/components/shared/incidents-workspace";

export const metadata = { title: "Response Incidents" };

export default function ResponseIncidentsPage() {
  return <IncidentsWorkspace mode="response" />;
}
