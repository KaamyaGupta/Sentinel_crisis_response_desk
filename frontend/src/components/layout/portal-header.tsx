"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import { ProfileMenu } from "@/components/ui/profile-menu";
import { workspaces } from "@/config/navigation";
import { clearSession, getStoredUser } from "@/lib/auth";
import { cn } from "@/lib/utils";
import type { User } from "@/types";

export function PortalHeader({ onMenu }: { onMenu: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setUser(getStoredUser());
  }, []);

  const activeWorkspace = workspaces.find((item) =>
    pathname.startsWith(item.href.replace(/\/dashboard$/, "")),
  );

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-line bg-ivory/95 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg text-navy hover:bg-mist lg:hidden"
          onClick={onMenu}
        >
          <Menu className="size-5" aria-hidden />
          <span className="sr-only">Open navigation</span>
        </button>
        <p className="font-mono text-xs text-teal-deep">{activeWorkspace?.label ?? "Workspace"}</p>
      </div>
      <div className="flex items-center gap-3">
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
                  active ? "bg-paper text-navy" : "text-ink-soft hover:text-navy",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        {user ? (
          <ProfileMenu
            name={user.name}
            email={user.email}
            items={[
              { label: "Public site", href: "/" },
              {
                label: "Log out",
                onSelect: () => {
                  clearSession();
                  setUser(null);
                  router.push("/login");
                },
              },
            ]}
          />
        ) : (
          <Link href="/login" className="text-sm font-medium text-navy hover:text-teal-deep">
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
}
