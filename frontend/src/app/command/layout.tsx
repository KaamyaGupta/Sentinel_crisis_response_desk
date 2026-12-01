import { PortalShell } from "@/components/layout/portal-shell";

export default function CommandLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalShell portal="command" accent="amber">
      {children}
    </PortalShell>
  );
}
