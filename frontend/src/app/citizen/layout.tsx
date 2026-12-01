import { PortalShell } from "@/components/layout/portal-shell";

export default function CitizenLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalShell portal="citizen" accent="teal">
      {children}
    </PortalShell>
  );
}
