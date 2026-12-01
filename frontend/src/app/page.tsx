import { PublicShell } from "@/components/layout/public-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardText, CardTitle } from "@/components/ui/card";

const route = ["Report", "Verify", "Coordinate", "Respond", "Resolve"];

export default function HomePage() {
  return (
    <PublicShell>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="font-mono text-xs tracking-wide text-teal-deep">Foundation</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-balance text-navy sm:text-5xl">
          When it matters most, help should be easier to find.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
          The shared layout, type, and colour system are in place. Public pages and the four workspaces are the next build.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/login" size="lg">
            Sign in
          </Button>
          <Button href="/register" variant="outline" size="lg">
            Create account
          </Button>
        </div>
        <ol className="mt-12 flex flex-wrap gap-3">
          {route.map((step, index) => (
            <li key={step} className="flex items-center gap-3">
              <span className="grid size-7 place-items-center rounded-full bg-navy font-mono text-xs text-ivory">
                {index + 1}
              </span>
              <span className="text-sm text-navy">{step}</span>
            </li>
          ))}
        </ol>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-20 sm:grid-cols-3 sm:px-6">
        <Card>
          <Badge tone="teal">Public</Badge>
          <CardTitle>Calm information</CardTitle>
          <CardText>Home, guidance, and sign-in share one light navigation shell.</CardText>
        </Card>
        <Card>
          <Badge tone="amber">Operations</Badge>
          <CardTitle>One response workspace</CardTitle>
          <CardText>Rescue, medical, relief, and organisations will share a single sidebar.</CardText>
        </Card>
        <Card>
          <Badge tone="navy">Preserved</Badge>
          <CardTitle>Existing services</CardTitle>
          <CardText>Auth stays on port 3001 and incidents on port 3002. This app serves port 5500.</CardText>
        </Card>
      </section>
    </PublicShell>
  );
}
