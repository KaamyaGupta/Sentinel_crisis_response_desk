import { PortalShell } from "@/components/layout/portal-shell";

export default function ResponseLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalShell portal="response" accent="navy">
      {children}
    </PortalShell>
  );
}
