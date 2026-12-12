"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Clock, LifeBuoy, MapPin, RefreshCw } from "lucide-react";
import { SearchFilterBar } from "@/components/shared/search-filter-bar";
import { SeverityBadge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/states";
import { ApiError, fetchIncidents } from "@/lib/api";
import { getStoredUser, getValidToken } from "@/lib/auth";
import { formatDateTime } from "@/lib/utils";
import type { Incident, IncidentStatus } from "@/types";

const statusGuidance: Record<IncidentStatus, string> = {
  reported: "Logged in the coordination queue and awaiting responder triage.",
  "in-progress": "Verified and assigned — field or coordination action is underway.",
  resolved: "Immediate emergency response is complete.",
  closed: "Case has been reviewed and archived.",
};

export function CitizenRequestsView() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const loadMyRequests = useCallback(async () => {
    const token = getValidToken();
    const user = getStoredUser();
    if (!token || !user) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetchIncidents(token);
      const mine = (res.incidents ?? []).filter(
        (item) =>
          item.reportedBy === user.id ||
          (user.email && item.reporterName === user.email),
      );
      setIncidents(mine);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Could not reach the incident service on port 3002. Confirm incident-service is running.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMyRequests();
  }, [loadMyRequests]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return incidents.filter((inc) => {
      if (q) {
        const hay = `${inc.title} ${inc.description} ${inc.location} ${inc._id}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (statusFilter === "active") {
        return inc.status === "reported" || inc.status === "in-progress";
      }
      if (statusFilter === "done") {
        return inc.status === "resolved" || inc.status === "closed";
      }
      if (statusFilter !== "all" && inc.status !== statusFilter) return false;
      return true;
    });
  }, [incidents, search, statusFilter]);

  if (loading) {
    return <LoadingState label="Loading your submitted requests" />;
  }

  if (error) {
    return (
      <ErrorState
        title="Unable to load your requests"
        message={error}
        action={
          <Button variant="outline" size="sm" onClick={loadMyRequests}>
            <RefreshCw className="size-4" aria-hidden />
            Try again
          </Button>
        }
      />
    );
  }

  if (incidents.length === 0) {
    return (
      <EmptyState
        title="You have not submitted any requests yet"
        message="When you submit an emergency SOS or assistance report, its live verification and response status will appear here."
        action={
          <Button href="/citizen/sos" variant="danger">
            <LifeBuoy className="size-4" aria-hidden />
            Request SOS assistance
          </Button>
        }
      />
    );
  }

  return (
    <div className="space-y-5">
      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search my requests"
        searchPlaceholder="Search by summary, location, or reference ID..."
        filters={[
          {
            id: "status",
            label: "Filter by status",
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              { value: "all", label: "All statuses" },
              { value: "active", label: "Active (Reported & In progress)" },
              { value: "done", label: "Completed (Resolved & Closed)" },
              { value: "reported", label: "Reported" },
              { value: "in-progress", label: "In progress" },
              { value: "resolved", label: "Resolved" },
              { value: "closed", label: "Closed" },
            ],
          },
        ]}
        onReset={() => {
          setSearch("");
          setStatusFilter("all");
        }}
        actions={
          <Button variant="outline" size="sm" onClick={loadMyRequests}>
            <RefreshCw className="size-4" aria-hidden />
            Refresh
          </Button>
        }
      />

      <p className="font-mono text-xs text-ink-soft">
        Showing {filtered.length} of {incidents.length} request{incidents.length === 1 ? "" : "s"}
      </p>

      {filtered.length === 0 ? (
        <EmptyState
          title="No requests match your filters"
          message="Clear the search text or select All statuses to see every request you submitted."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearch("");
                setStatusFilter("all");
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const open = expandedId === item._id;
            return (
              <Card key={item._id} className="space-y-3 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-ink-soft">
                    REF #{item._id.slice(-8).toUpperCase()}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <SeverityBadge severity={item.severity} />
                    <StatusBadge status={item.status} />
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-navy">{item.title}</h2>
                  <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-soft">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5 text-teal-deep" aria-hidden />
                      {item.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Clock className="size-3.5 text-teal-deep" aria-hidden />
                      {formatDateTime(item.createdAt)}
                    </span>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-ink">
                  {open || item.description.length <= 160
                    ? item.description
                    : `${item.description.slice(0, 160)}…`}
                </p>

                {open ? (
                  <div className="space-y-2 rounded-xl border border-line bg-ivory/75 p-4 text-sm">
                    <p className="text-navy">
                      <strong>What this status means:</strong> {statusGuidance[item.status]}
                    </p>
                    <p className="font-mono text-xs text-ink-soft">
                      Full ID: {item._id} · Last updated {formatDateTime(item.updatedAt)}
                    </p>
                  </div>
                ) : null}

                <div className="border-t border-line pt-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-expanded={open}
                    onClick={() => setExpandedId(open ? null : item._id)}
                  >
                    {open ? (
                      <>
                        <ChevronUp className="size-4" aria-hidden />
                        Hide details
                      </>
                    ) : (
                      <>
                        <ChevronDown className="size-4" aria-hidden />
                        View status &amp; full details
                      </>
                    )}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
