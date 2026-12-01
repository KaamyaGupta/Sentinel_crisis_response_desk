import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";

export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <div className="mx-auto h-px w-full max-w-6xl bg-navy/15" aria-hidden />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  );
}
