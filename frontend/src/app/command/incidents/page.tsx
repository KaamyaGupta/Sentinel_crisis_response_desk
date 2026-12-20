import { IncidentsWorkspace } from "@/components/shared/incidents-workspace";

export const metadata = { title: "Command Incidents" };

export default function CommandIncidentsPage() {
  return <IncidentsWorkspace mode="command" />;
}
