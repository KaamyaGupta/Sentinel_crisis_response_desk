"use client";

import { useState } from "react";
import { Input, Select, Textarea } from "@/components/ui/forms";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { ErrorState } from "@/components/ui/states";
import { useToast } from "@/components/ui/toast";
import { ApiError, createIncident } from "@/lib/api";
import { ACTIVITY_LOG_KEY, getValidToken } from "@/lib/auth";
import type { Incident, Severity } from "@/types";

type FieldErrors = {
  title?: string;
  location?: string;
  description?: string;
};

export function rowActivityLog(type: "created" | "updated" | "resolved" | "deleted", title: string, extra = "") {
  try {
    const raw = JSON.parse(localStorage.getItem(ACTIVITY_LOG_KEY) || "[]");
    const list = Array.isArray(raw) ? raw : [];
    list.unshift({ type, title, extra, timestamp: new Date().toISOString() });
    localStorage.setItem(ACTIVITY_LOG_KEY, JSON.stringify(list.slice(0, 25)));
  } catch {
    // Ignore optional localStorage log failure.
  }
}

export function IncidentReportModal({
  open,
  onClose,
  onCreated,
}: {
  open: boolean;
  onClose: () => void;
  onCreated: (incident: Incident) => void;
}) {
  const toast = useToast();
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [severity, setSeverity] = useState<Severity>("high");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function resetForm() {
    setTitle("");
    setLocation("");
    setSeverity("high");
    setDescription("");
    setErrors({});
    setSubmitError(null);
  }

  function handleClose() {
    if (submitting) return;
    resetForm();
    onClose();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);

    const nextErrors: FieldErrors = {};
    if (!title.trim()) nextErrors.title = "Incident title is required.";
    if (!location.trim()) nextErrors.location = "Location is required.";
    if (!description.trim()) nextErrors.description = "Description is required.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const token = getValidToken();
    if (!token) {
      setSubmitError("Session expired. Please sign in again.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await createIncident(
        {
          title: title.trim(),
          location: location.trim(),
          severity,
          description: description.trim(),
        },
        token,
      );
      rowActivityLog("created", res.incident.title, res.incident.severity);
      toast("Incident logged in operations queue.", "success");
      resetForm();
      onCreated(res.incident);
      onClose();
    } catch (err) {
      setSubmitError(
        err instanceof ApiError
          ? err.message
          : "Could not reach incident-service on port 3002.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal
      open={open}
      title="Log new incident report"
      description="Creates a verified incident record directly in the incident microservice."
      onClose={handleClose}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {submitError ? <ErrorState title="Submission failed" message={submitError} /> : null}
        <Input
          label="Incident title"
          placeholder="e.g., Embankment breach near Sector N1 bridge"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={errors.title}
          required
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Location"
            placeholder="Ward, landmark, or GPS"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            error={errors.location}
            required
          />
          <Select label="Severity" value={severity} onChange={(e) => setSeverity(e.target.value as Severity)}>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </Select>
        </div>
        <Textarea
          label="Operational details"
          placeholder="Describe affected people, access constraints, and immediate response required..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          error={errors.description}
          required
        />
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={handleClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" disabled={submitting}>
            {submitting ? "Logging…" : "Log incident"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
