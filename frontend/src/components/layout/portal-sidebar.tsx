"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/shared/logo";
import type { NavGroup } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function PortalSidebar({
  title,
  groups,
  onNavigate,
}: {
  title: string;
  groups: NavGroup[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full flex-col bg-navy text-ivory">
      <div className="px-5 pt-5 pb-4">
        <Logo tone="ivory" />
        <p className="mt-3 font-mono text-[11px] tracking-wide text-ivory/65">{title}</p>
      </div>
      <nav aria-label={title} className="flex-1 space-y-6 overflow-y-auto px-3 pb-6">
        {groups.map((group) => (
          <div key={group.label ?? title}>
            {group.label ? (
              <p className="px-3 pb-2 font-mono text-[11px] tracking-wide text-ivory/45">{group.label}</p>
            ) : null}
            <ul className="space-y-1">
              {group.items.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm",
                        active ? "bg-white/12 text-ivory" : "text-ivory/75 hover:bg-white/8 hover:text-ivory",
                      )}
                    >
                      <Icon className="size-4 shrink-0" aria-hidden />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
