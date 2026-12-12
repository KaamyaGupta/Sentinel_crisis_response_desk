"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Clock,
  LifeBuoy,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { SeverityBadge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardText, CardTitle } from "@/components/ui/card";
import { fetchIncidents } from "@/lib/api";
import { getStoredUser, getValidToken } from "@/lib/auth";
import { formatDateTime } from "@/lib/utils";
import type { Incident, User } from "@/types";

const hubCards = [
  {
    title: "Public alerts",
    description: "Review regional advisories and official safety instructions.",
    href: "/citizen/alerts",
    icon: Bell,
  },
  {
    title: "Safe places & shelters",
    description: "Locate relief shelters, medical aid posts, and evacuation points.",
    href: "/citizen/safe-places",
    icon: MapPin,
  },
  {
    title: "Family safety",
    description: "Keep household check-in status and emergency contacts handy.",
    href: "/citizen/family-safety",
    icon: Users,
  },
  {
    title: "Preparedness checklist",
    description: "Track your 72-hour household emergency kit items.",
    href: "/citizen/preparedness",
    icon: BookOpen,
  },
];

export function CitizenDashboardView() {
  const [user, setUser] = useState<User | null>(null);
  const [myRequests, setMyRequests] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [serviceOffline, setServiceOffline] = useState(false);

  useEffect(() => {
    const storedUser = getStoredUser();
    const token = getValidToken();
    setUser(storedUser);

    if (!token || !storedUser) {
      setLoading(false);
      return;
    }

    fetchIncidents(token)
      .then((res) => {
        const mine = (res.incidents ?? []).filter(
          (item) =>
            item.reportedBy === storedUser.id ||
            (storedUser.email && item.reporterName === storedUser.email),
        );
        setMyRequests(mine);
      })
      .catch(() => {
        setServiceOffline(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const activeCount = myRequests.filter(
    (i) => i.status === "reported" || i.status === "in-progress",
  ).length;
  const resolvedCount = myRequests.filter(
    (i) => i.status === "resolved" || i.status === "closed",
  ).length;
  const recent = myRequests.slice(0, 3);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Citizen Portal"
        title={user ? `Welcome, ${user.name}` : "Citizen overview"}
        description="Request urgent assistance, follow your submitted reports, and keep your household prepared."
        actions={
          <Button href="/citizen/requests" variant="outline" size="sm">
            <ClipboardList className="size-4" aria-hidden />
            My requests
          </Button>
        }
      />

      <section
        aria-label="Emergency SOS quick launch"
        className="rounded-2xl border border-alert/35 bg-paper p-5 shadow-xs sm:p-6"
      >
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-alert text-white">
              <LifeBuoy className="size-6" aria-hidden />
            </span>
            <div>
              <h2 className="text-lg font-semibold text-navy">Need emergency help right now?</h2>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-ink-soft">
                Send an SOS report with your category and GPS coordinates to the Unified Response desk. For immediate life-safety danger, call{" "}
                <strong className="font-mono text-navy">112</strong> first.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Button href="/citizen/sos" variant="danger" size="lg">
              <LifeBuoy className="size-4" aria-hidden />
              Request SOS help
            </Button>
            <Button href="tel:112" variant="outline" size="lg">
              <Phone className="size-4" aria-hidden />
              Call 112
            </Button>
          </div>
        </div>
      </section>

      <section aria-labelledby="requests-summary-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="requests-summary-heading" className="text-xl font-semibold text-navy">
            Your assistance requests
          </h2>
          <Link
            href="/citizen/requests"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-deep hover:underline"
          >
            Open full history
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            label="Active requests"
            value={loading ? "…" : serviceOffline ? "—" : activeCount}
            hint="Reported or in progress"
            icon={Clock}
            tone="amber"
          />
          <StatCard
            label="Resolved requests"
            value={loading ? "…" : serviceOffline ? "—" : resolvedCount}
            hint="Resolved or closed"
            icon={CheckCircle2}
            tone="teal"
          />
          <StatCard
            label="Total submitted"
            value={loading ? "…" : serviceOffline ? "—" : myRequests.length}
            hint="Linked to your account"
            icon={ClipboardList}
            tone="navy"
          />
        </div>

        {serviceOffline ? (
          <Card className="border-amber/35 bg-amber-soft/45 p-4 text-sm text-navy">
            Incident service (port 3002) is currently unreachable, so live request counts cannot be displayed.
          </Card>
        ) : !loading && recent.length > 0 ? (
          <div className="space-y-3">
            {recent.map((item) => (
              <Card key={item._id} className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-navy">{item.title}</p>
                  <p className="mt-1 text-xs text-ink-soft">
                    {item.location} · <span className="font-mono">{formatDateTime(item.createdAt)}</span>
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <SeverityBadge severity={item.severity} />
                  <StatusBadge status={item.status} />
                </div>
              </Card>
            ))}
          </div>
        ) : !loading ? (
          <Card className="flex flex-col items-start justify-between gap-3 p-5 sm:flex-row sm:items-center">
            <p className="text-sm text-ink-soft">
              You have no submitted requests yet. Any SOS report you send will appear here automatically.
            </p>
            <Button href="/citizen/sos" variant="outline" size="sm">
              Open SOS intake
            </Button>
          </Card>
        ) : null}
      </section>

      <section aria-labelledby="safety-tools-heading" className="space-y-4">
        <h2 id="safety-tools-heading" className="text-xl font-semibold text-navy">
          Safety &amp; readiness tools
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {hubCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link key={card.href} href={card.href} className="group block">
                <Card className="h-full p-5 transition-colors group-hover:border-teal">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid size-10 place-items-center rounded-lg bg-teal-soft text-teal-deep">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <ArrowRight className="size-4 text-ink-soft transition-transform group-hover:translate-x-0.5 group-hover:text-teal-deep" aria-hidden />
                  </div>
                  <div className="mt-4">
                    <CardTitle>{card.title}</CardTitle>
                    <CardText>{card.description}</CardText>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
