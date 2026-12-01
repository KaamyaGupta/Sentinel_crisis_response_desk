"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import type { NavGroup, PortalAccent } from "@/config/navigation";
import { cn } from "@/lib/utils";

const activeStyles: Record<PortalAccent, string> = {
  teal: "border-l-2 border-teal bg-white/12 text-ivory",
  navy: "border-l-2 border-ivory bg-white/12 text-ivory",
  amber: "border-l-2 border-amber bg-white/12 text-ivory",
  sage: "border-l-2 border-teal-soft bg-white/12 text-ivory",
};

const accentDot: Record<PortalAccent, string> = {
  teal: "bg-teal",
  navy: "bg-ivory",
  amber: "bg-amber",
  sage: "bg-teal-soft",
};

export function PortalSidebar({
  title,
  groups,
  accent = "navy",
  onNavigate,
}: {
  title: string;
  groups: NavGroup[];
  accent?: PortalAccent;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full flex-col bg-navy text-ivory">
      <div className="px-5 pt-5 pb-4">
        <Logo tone="ivory" />
        <div className="mt-3 flex items-center gap-2">
          <span className={cn("size-2 rounded-full", accentDot[accent])} aria-hidden />
          <p className="font-mono text-[11px] tracking-wide text-ivory/75">{title}</p>
        </div>
      </div>
      <nav aria-label={title} className="flex-1 space-y-6 overflow-y-auto px-3 pb-6">
        {groups.map((group) => (
          <div key={group.label ?? title}>
            {group.label ? (
              <p className="px-3 pb-2 font-mono text-[11px] tracking-wide text-ivory/50">
                {group.label}
              </p>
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
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                        active
                          ? activeStyles[accent]
                          : "text-ivory/75 hover:bg-white/8 hover:text-ivory",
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
      <div className="border-t border-white/10 p-3">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center justify-between rounded-lg px-3 py-2 text-xs text-ivory/70 hover:bg-white/8 hover:text-ivory"
        >
          <span>Public information site</span>
          <ArrowUpRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </aside>
  );
}
