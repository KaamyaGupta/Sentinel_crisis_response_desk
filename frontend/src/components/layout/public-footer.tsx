import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { publicNav } from "@/config/navigation";

export function PublicFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Logo />
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">
              One connected platform for emergency information, coordinated assistance, and disaster response.
            </p>
          </div>
          <p className="font-mono text-xs text-ink-soft">Report · Verify · Coordinate · Respond · Resolve</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {publicNav.map((item) => (
            <Link key={item.href} href={item.href} className="text-ink-soft hover:text-navy">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
