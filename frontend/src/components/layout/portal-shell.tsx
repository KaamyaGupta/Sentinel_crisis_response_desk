"use client";

import { useState } from "react";
import { PortalHeader } from "@/components/layout/portal-header";
import { PortalSidebar } from "@/components/layout/portal-sidebar";
import type { NavGroup } from "@/config/navigation";

export function PortalShell({
  title,
  groups,
  children,
}: {
  title: string;
  groups: NavGroup[];
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ivory lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)]">
      <div className="hidden lg:block">
        <div className="sticky top-0 h-screen">
          <PortalSidebar title={title} groups={groups} />
        </div>
      </div>
      {open ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-navy/40"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
          />
          <div className="relative h-full w-72 max-w-[85vw]">
            <PortalSidebar title={title} groups={groups} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      ) : null}
      <div className="min-w-0">
        <PortalHeader onMenu={() => setOpen(true)} />
        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
