"use client";

import { useState } from "react";
import {
  Flame,
  HeartPulse,
  HelpCircle,
  Home,
  LocateFixed,
  Paperclip,
  Send,
  ShieldAlert,
  Waves,
} from "lucide-react";
import { CitizenSosReceipt } from "@/components/shared/citizen-sos-receipt";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select, Textarea } from "@/components/ui/forms";
import { ErrorState } from "@/components/ui/states";
import { useToast } from "@/components/ui/toast";
import { ApiError, createIncident } from "@/lib/api";
import { ACTIVITY_LOG_KEY, getValidToken } from "@/lib/auth";
import { cn } from "@/lib/utils";
import type { Incident, Severity } from "@/types";

const categories = [
  { id: "medical", label: "Medical emergency", hint: "Injury, illness, ambulance need", icon: HeartPulse, severity: "critical" as Severity },
  { id: "flood", label: "Flood or water rescue", hint: "Rising water, stranded household", icon: Waves, severity: "high" as Severity },
  { id: "trapped", label: "Trapped or structural", hint: "Collapsed wall, blocked exit", icon: ShieldAlert, severity: "critical" as Severity },
  { id: "fire", label: "Fire or smoke", hint: "Active flame, electrical hazard", icon: Flame, severity: "critical" as Severity },
  { id: "relief", label: "Shelter, food or water", hint: "Essential supplies, safe shelter", icon: Home, severity: "medium" as Severity },
  { id: "other", label: "Other urgent help", hint: "Road blockage, utility hazard", icon: HelpCircle, severity: "medium" as Severity },
];

type FieldErrors = { summary?: string; location?: string; description?: string };

export function CitizenSosForm() {
  const toast = useToast();
  const [categoryId, setCategoryId] = useState(categories[0].id);
  const [summary, setSummary] = useState("");
  const [location, setLocation] = useState("");
  const [severity, setSeverity] = useState<Severity>(categories[0].severity);
  const [description, setDescription] = useState("");
  const [locating, setLocating] = useState(false);
  const [geoMessage, setGeoMessage] = useState<string | null>(null);
  const [showAttachmentNote, setShowAttachmentNote] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState<Incident | null>(null);

  const selectedCategory = categories.find((c) => c.id === categoryId) ?? categories[0];

  function selectCategory(id: string) {
    const found = categories.find((c) => c.id === id);
    setCategoryId(id);
    if (found) setSeverity(found.severity);
  }

  function handleUseMyLocation() {
    setGeoMessage(null);
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      setGeoMessage("Geolocation is not supported by this browser. Please enter your address or landmark.");
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(5);
        const lng = pos.coords.longitude.toFixed(5);
        const acc = Math.round(pos.coords.accuracy);
        const coordsText = `GPS ${lat}, ${lng} (±${acc}m)`;
        setLocation((prev) => (prev.trim() && !prev.startsWith("GPS ") ? `${prev.trim()} · ${coordsText}` : coordsText));
        setGeoMessage("Coordinates captured. Add a street or landmark name if possible.");
        setErrors((prev) => ({ ...prev, location: undefined }));
        setLocating(false);
      },
      (err) => {
        const reason =
          err.code === err.PERMISSION_DENIED
            ? "Location permission was declined."
            : "Could not read device coordinates.";
        setGeoMessage(`${reason} Type your street, ward, or nearest landmark instead.`);
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 },
    );
  }

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (!summary.trim()) next.summary = "Enter a short summary of what is happening.";
    if (!location.trim()) next.location = "Enter a location or tap Use my location.";
    if (description.trim().length < 10) {
      next.description = "Add a few clear details (people affected, landmarks, access conditions).";
    }
    return next;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const token = getValidToken();
    if (!token) {
      setSubmitError("Your session expired. Please sign in again.");
      return;
    }

    setSubmitting(true);
    try {
      const fullTitle = `[${selectedCategory.label}] ${summary.trim()}`;
      const res = await createIncident(
        { title: fullTitle, description: description.trim(), location: location.trim(), severity },
        token,
      );
      try {
        const log = JSON.parse(localStorage.getItem(ACTIVITY_LOG_KEY) || "[]");
        log.unshift({ type: "created", title: fullTitle, extra: severity, timestamp: new Date().toISOString() });
        localStorage.setItem(ACTIVITY_LOG_KEY, JSON.stringify(log.slice(0, 20)));
      } catch {
        // Ignore optional localStorage log failure.
      }
      setCreated(res.incident);
      toast("SOS request submitted to response desk.", "success");
    } catch (error) {
      setSubmitError(
        error instanceof ApiError
          ? error.message
          : "Could not reach the incident service on port 3002. Check that incident-service is running.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (created) {
    return (
      <CitizenSosReceipt
        incident={created}
        onReset={() => {
          setCreated(null);
          setSummary("");
          setDescription("");
        }}
      />
    );
  }

  return (
    <Card className="p-5 sm:p-7">
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {submitError ? <ErrorState title="Could not submit SOS request" message={submitError} /> : null}

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-navy">1. What kind of help is needed?</legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const selected = cat.id === categoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => selectCategory(cat.id)}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border p-3.5 text-left transition-colors",
                    selected
                      ? "border-navy bg-navy text-ivory"
                      : "border-line bg-ivory/60 text-navy hover:border-teal",
                  )}
                >
                  <Icon className={cn("mt-0.5 size-4 shrink-0", selected ? "text-teal-soft" : "text-teal-deep")} aria-hidden />
                  <span>
                    <span className="block text-sm font-semibold">{cat.label}</span>
                    <span className={cn("block text-xs", selected ? "text-ivory/75" : "text-ink-soft")}>{cat.hint}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <Input
              label="2. Short summary"
              placeholder="e.g., Family of 4 stranded on second floor"
              value={summary}
              onChange={(e) => {
                setSummary(e.target.value);
                if (errors.summary) setErrors((prev) => ({ ...prev, summary: undefined }));
              }}
              error={errors.summary}
              required
            />
          </div>
          <Select label="Urgency" value={severity} onChange={(e) => setSeverity(e.target.value as Severity)}>
            <option value="critical">Critical — immediate danger</option>
            <option value="high">High — urgent response</option>
            <option value="medium">Medium — prompt assistance</option>
            <option value="low">Low — non-life-threatening</option>
          </Select>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="min-w-0 flex-1">
              <Input
                label="3. Location or landmark"
                placeholder="Street, ward, building name, or coordinates"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  if (errors.location) setErrors((prev) => ({ ...prev, location: undefined }));
                }}
                error={errors.location}
                required
              />
            </div>
            <Button type="button" variant="outline" onClick={handleUseMyLocation} disabled={locating}>
              <LocateFixed className="size-4" aria-hidden />
              {locating ? "Locating…" : "Use my location"}
            </Button>
          </div>
          {geoMessage ? <p className="text-xs text-teal-deep">{geoMessage}</p> : null}
        </div>

        <Textarea
          label="4. Situation details"
          placeholder="Number of people, medical conditions, floor level, nearest accessible road..."
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
          }}
          error={errors.description}
          required
        />

        <div className="rounded-xl border border-dashed border-line bg-ivory/65 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Paperclip className="size-4 text-ink-soft" aria-hidden />
              <span className="text-sm font-medium text-navy">Evidence attachment (photo / audio)</span>
              <Badge tone="neutral" className="text-xs normal-case">Planned / Not available yet</Badge>
            </div>
            <Button type="button" variant="ghost" size="sm" onClick={() => setShowAttachmentNote((v) => !v)}>
              {showAttachmentNote ? "Hide note" : "Why unavailable?"}
            </Button>
          </div>
          {showAttachmentNote ? (
            <p className="mt-2.5 text-xs leading-relaxed text-ink-soft">
              Media storage is not connected to the incident service yet. Describe visible landmarks, water depth, or hazards in the details field above.
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <p className="text-xs text-ink-soft">Submits directly to the live incident coordination queue.</p>
          <Button type="submit" variant="danger" size="lg" disabled={submitting}>
            <Send className="size-4" aria-hidden />
            {submitting ? "Sending SOS…" : "Send SOS request"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
