import { PortalShell } from "@/components/layout/portal-shell";

export default function RecoveryLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalShell portal="recovery" accent="sage">
      {children}
    </PortalShell>
  );
}
