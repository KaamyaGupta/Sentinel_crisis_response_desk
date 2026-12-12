"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, LifeBuoy, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/ui/page-heading";
import { ProfileMenu } from "@/components/ui/profile-menu";
import { useToast } from "@/components/ui/toast";
import { workspaces, type NavGroup, type PortalAccent } from "@/config/navigation";
import {
  AUTH_CHANGE_EVENT,
  clearSession,
  getStoredUser,
  getTokenExpiryDate,
  getValidToken,
} from "@/lib/auth";
import { cn, formatDateTime } from "@/lib/utils";
import type { User } from "@/types";

const accentBorder: Record<PortalAccent, string> = {
  teal: "border-t-2 border-t-teal",
  navy: "border-t-2 border-t-navy",
  amber: "border-t-2 border-t-amber",
  sage: "border-t-2 border-t-teal-deep",
};

export function PortalHeader({
  portalTitle,
  groups,
  accent = "navy",
  onMenu,
}: {
  portalTitle: string;
  groups: NavGroup[];
  accent?: PortalAccent;
  onMenu: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const toast = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [expiresLabel, setExpiresLabel] = useState<string | null>(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function syncSession() {
      const token = getValidToken();
      setUser(token ? getStoredUser() : null);
      const exp = token ? getTokenExpiryDate(token) : null;
      setExpiresLabel(exp ? `Session until ${formatDateTime(exp)}` : null);
    }

    syncSession();
    window.addEventListener(AUTH_CHANGE_EVENT, syncSession);
    window.addEventListener("storage", syncSession);
    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncSession);
      window.removeEventListener("storage", syncSession);
    };
  }, []);

  useEffect(() => {
    if (!notifOpen) return;

    function onPointerDown(event: MouseEvent) {
      if (!notifRef.current?.contains(event.target as Node)) setNotifOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setNotifOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [notifOpen]);

  const activeWorkspace = workspaces.find((item) =>
    pathname.startsWith(item.href.replace(/\/dashboard$/, "")),
  );
  const allItems = groups.flatMap((group) => group.items);
  const activeItem = allItems.find((item) => item.href === pathname);
  const homeHref = allItems[0]?.href;

  const breadcrumbs = activeItem
    ? [{ label: portalTitle, href: homeHref }, { label: activeItem.label }]
    : [{ label: portalTitle }];

  return (
    <header
      className={cn(
        "sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-line bg-ivory/95 px-4 backdrop-blur-sm sm:px-6",
        accentBorder[accent],
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          className="grid size-10 shrink-0 place-items-center rounded-lg text-navy hover:bg-mist lg:hidden"
          onClick={onMenu}
        >
          <Menu className="size-5" aria-hidden />
          <span className="sr-only">Open navigation</span>
        </button>
        <div className="min-w-0 truncate">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {pathname.startsWith("/citizen") && pathname !== "/citizen/sos" ? (
          <Button href="/citizen/sos" variant="danger" size="sm">
            <LifeBuoy className="size-4" aria-hidden />
            <span>SOS</span>
          </Button>
        ) : null}

        <nav aria-label="Workspaces" className="hidden items-center gap-1 md:flex">
          {workspaces.map((item) => {
            const active = item.label === activeWorkspace?.label;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-2.5 py-1.5 text-sm",
                  active ? "bg-paper font-medium text-navy shadow-xs" : "text-ink-soft hover:text-navy",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div ref={notifRef} className="relative">
          <button
            type="button"
            className="grid size-10 place-items-center rounded-lg border border-line bg-paper text-navy hover:bg-mist"
            aria-expanded={notifOpen}
            aria-haspopup="dialog"
            aria-label="Notifications"
            onClick={() => setNotifOpen((value) => !value)}
          >
            <Bell className="size-4" aria-hidden />
          </button>
          {notifOpen ? (
            <div
              role="dialog"
              aria-label="Notifications"
              className="surface absolute right-0 z-30 mt-2 w-72 p-4"
            >
              <p className="text-sm font-semibold text-navy">Notifications</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                Planned / Not available yet. Verified alerts and dispatch updates will appear here once connected.
              </p>
            </div>
          ) : null}
        </div>

        {user ? (
          <ProfileMenu
            name={user.name}
            email={user.email}
            items={[
              ...(expiresLabel
                ? [{ label: expiresLabel, onSelect: () => toast(expiresLabel, "info") }]
                : []),
              { label: "Public site", href: "/" },
              {
                label: "Log out",
                onSelect: () => {
                  clearSession();
                  setUser(null);
                  toast("You have been logged out.", "info");
                  router.replace("/login");
                },
              },
            ]}
          />
        ) : (
          <Link
            href="/login"
            className="rounded-lg border border-line bg-paper px-3 py-2 text-sm font-medium text-navy hover:bg-mist"
          >
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
}
