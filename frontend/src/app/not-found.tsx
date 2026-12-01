import { PublicShell } from "@/components/layout/public-shell";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/ui/page-heading";

export default function NotFound() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-xl px-4 py-20 sm:px-6">
        <PageHeading
          eyebrow="404"
          title="This page is not part of the foundation yet"
          description="The address is on the site map. It will be built in a later phase."
        />
        <div className="mt-8">
          <Button href="/">Back home</Button>
        </div>
      </div>
    </PublicShell>
  );
}
