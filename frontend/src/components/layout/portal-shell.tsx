"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PortalHeader } from "@/components/layout/portal-header";
import { PortalSidebar } from "@/components/layout/portal-sidebar";
import { AuthGuard } from "@/components/shared/auth-guard";
import { portalConfigs, type PortalAccent, type PortalId } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function PortalShell({
  portal,
  accent,
  children,
}: {
  portal: PortalId;
  accent?: PortalAccent;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const config = portalConfigs[portal];
  const resolvedAccent = accent ?? config.accent;
  const bottomNav = config.bottomNav;

  return (
    <AuthGuard>
      <div className="min-h-screen bg-ivory lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)]">
      <div className="hidden lg:block">
        <div className="sticky top-0 h-screen">
          <PortalSidebar
            title={config.title}
            groups={config.groups}
            accent={resolvedAccent}
          />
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
            <PortalSidebar
              title={config.title}
              groups={config.groups}
              accent={resolvedAccent}
              onNavigate={() => setOpen(false)}
            />
          </div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-col">
        <PortalHeader
          portalTitle={config.title}
          groups={config.groups}
          accent={resolvedAccent}
          onMenu={() => setOpen(true)}
        />
        <main className={cn("flex-1 px-4 py-6 sm:px-6 lg:px-8", bottomNav ? "pb-24 lg:pb-8" : "")}>
          {children}
        </main>
      </div>

      {bottomNav && bottomNav.length > 0 ? (
        <nav
          aria-label="Citizen mobile navigation"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 backdrop-blur-sm lg:hidden"
        >
          <ul className="grid grid-cols-5">
            {bottomNav.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              const isSos = item.href === "/citizen/sos";
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-medium",
                      active
                        ? isSos
                          ? "text-alert-deep"
                          : "text-teal-deep"
                        : isSos
                          ? "text-alert"
                          : "text-ink-soft hover:text-navy",
                    )}
                  >
                    <Icon className="size-4" aria-hidden />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
      </div>
    </AuthGuard>
  );
}
