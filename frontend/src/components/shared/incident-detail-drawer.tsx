"use client";

import { useEffect, useState } from "react";
import { Clock, MapPin, Trash2, User } from "lucide-react";
import { DetailPanel } from "@/components/shared/detail-panel";
import { rowActivityLog } from "@/components/shared/incident-report-modal";
import { SeverityBadge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/forms";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { ApiError, deleteIncident, fetchIncident, updateIncident } from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import { formatDateTime } from "@/lib/utils";
import type { Incident, IncidentStatus, Severity } from "@/types";

export function IncidentDetailDrawer({
  incident,
  onClose,
  onUpdated,
  onDeleted,
}: {
  incident: Incident | null;
  onClose: () => void;
  onUpdated: (updated: Incident) => void;
  onDeleted: (id: string) => void;
}) {
  const toast = useToast();
  const [live, setLive] = useState<Incident | null>(incident);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setLive(incident);
    setConfirmDelete(false);
    if (!incident) return;

    const token = getValidToken();
    if (!token) return;

    let active = true;
    fetchIncident(incident._id, token)
      .then((res) => {
        if (active && res.incident) setLive(res.incident);
      })
      .catch(() => {
        // Keep cached row if background detail refresh fails.
      });

    return () => {
      active = false;
    };
  }, [incident]);

  async function handlePatch(updates: { status?: IncidentStatus; severity?: Severity }) {
    if (!live) return;
    const token = getValidToken();
    if (!token) return;

    setSaving(true);
    try {
      const res = await updateIncident(live._id, updates, token);
      setLive(res.incident);
      onUpdated(res.incident);
      if (updates.status) {
        rowActivityLog(
          updates.status === "resolved" || updates.status === "closed" ? "resolved" : "updated",
          res.incident.title,
          updates.status,
        );
      } else if (updates.severity) {
        rowActivityLog("updated", res.incident.title, `severity: ${updates.severity}`);
      }
      toast("Incident record updated.", "success");
    } catch (err) {
      toast(err instanceof ApiError ? err.message : "Failed to update incident.", "error");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!live) return;
    const token = getValidToken();
    if (!token) return;

    setDeleting(true);
    try {
      await deleteIncident(live._id, token);
      rowActivityLog("deleted", live.title);
      toast("Incident deleted.", "info");
      setConfirmDelete(false);
      onDeleted(live._id);
      onClose();
    } catch (err) {
      toast(err instanceof ApiError ? err.message : "Failed to delete incident.", "error");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <DetailPanel
        open={Boolean(live)}
        onClose={onClose}
        eyebrow={live ? `INCIDENT · #${live._id.slice(-8).toUpperCase()}` : undefined}
        title={live?.title ?? "Incident detail"}
        badges={
          live ? (
            <>
              <SeverityBadge severity={live.severity} />
              <StatusBadge status={live.status} />
            </>
          ) : null
        }
        footer={
          live ? (
            <div className="flex items-center justify-between gap-3">
              <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(true)} disabled={saving}>
                <Trash2 className="size-4 text-alert-deep" aria-hidden />
                <span className="text-alert-deep">Delete record</span>
              </Button>
              <Button variant="outline" size="sm" onClick={onClose}>
                Done
              </Button>
            </div>
          ) : null
        }
      >
        {live ? (
          <>
            <div className="space-y-2 rounded-xl border border-line bg-ivory/75 p-4 text-sm">
              <p className="flex items-center gap-2 text-navy">
                <MapPin className="size-4 shrink-0 text-teal-deep" aria-hidden />
                <span>{live.location}</span>
              </p>
              <p className="flex items-center gap-2 text-ink-soft">
                <User className="size-4 shrink-0 text-teal-deep" aria-hidden />
                <span>Reported by {live.reporterName || "Unknown"}</span>
              </p>
              <p className="flex items-center gap-2 font-mono text-xs text-ink-soft">
                <Clock className="size-4 shrink-0 text-teal-deep" aria-hidden />
                <span>Created {formatDateTime(live.createdAt)}</span>
              </p>
              <p className="pl-6 font-mono text-xs text-ink-soft">
                Updated {formatDateTime(live.updatedAt)} · ID {live._id}
              </p>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-mono text-xs tracking-wide text-navy">FULL DESCRIPTION</h3>
              <p className="rounded-xl border border-line bg-paper p-4 text-sm leading-relaxed whitespace-pre-wrap text-ink">
                {live.description}
              </p>
            </div>

            <div className="grid gap-4 border-t border-line pt-4 sm:grid-cols-2">
              <Select
                label="Operational status"
                value={live.status}
                disabled={saving}
                onChange={(e) => handlePatch({ status: e.target.value as IncidentStatus })}
              >
                <option value="reported">Reported</option>
                <option value="in-progress">In progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </Select>
              <Select
                label="Triaged severity"
                value={live.severity}
                disabled={saving}
                onChange={(e) => handlePatch({ severity: e.target.value as Severity })}
              >
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </Select>
            </div>
          </>
        ) : null}
      </DetailPanel>

      <Modal
        open={confirmDelete}
        title="Delete incident record permanently?"
        description="This removes the incident from the incident microservice database and cannot be undone."
        onClose={() => setConfirmDelete(false)}
      >
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setConfirmDelete(false)} disabled={deleting}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete} disabled={deleting}>
            {deleting ? "Deleting…" : "Delete permanently"}
          </Button>
        </div>
      </Modal>
    </>
  );
}
