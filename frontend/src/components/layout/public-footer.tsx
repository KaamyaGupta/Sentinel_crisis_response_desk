import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { authRoutes, publicNav, workspaces } from "@/config/navigation";

export function PublicFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">
              One connected platform for emergency information, coordinated assistance and disaster response.
            </p>
            <p className="mt-4 font-mono text-xs text-teal-deep">
              Report · Verify · Coordinate · Respond · Resolve
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs tracking-wide text-navy">PUBLIC GUIDANCE</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {publicNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-ink-soft hover:text-navy">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs tracking-wide text-navy">WORKSPACES</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {workspaces.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-ink-soft hover:text-navy">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs tracking-wide text-navy">ACCESS</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href={authRoutes.login} className="text-ink-soft hover:text-navy">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href={authRoutes.register} className="text-ink-soft hover:text-navy">
                  Create account
                </Link>
              </li>
              <li>
                <Link href="/citizen/sos" className="font-medium text-alert-deep hover:underline">
                  Emergency SOS
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-line pt-6 text-xs text-ink-soft sm:flex-row">
          <p>
            In life-threatening emergencies, always contact local emergency services (<span className="font-mono text-navy">112</span>) immediately.
          </p>
          <p className="font-mono">Disaster Management System</p>
        </div>
      </div>
    </footer>
  );
}
