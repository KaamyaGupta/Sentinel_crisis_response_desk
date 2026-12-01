"use client";

import { useState } from "react";
import { Bell, Plus } from "lucide-react";
import { SearchFilterBar } from "@/components/shared/search-filter-bar";
import { Badge, SeverityBadge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardText, CardTitle } from "@/components/ui/card";
import { Input, Select, Textarea } from "@/components/ui/forms";
import { Modal } from "@/components/ui/modal";
import { ProfileMenu } from "@/components/ui/profile-menu";
import { Tabs } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/toast";

export function InteractivePreview() {
  const toast = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("all");
  const [status, setStatus] = useState("all");
  const [titleValue, setTitleValue] = useState("");

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-navy">Forms & SearchFilterBar</h2>
        <SearchFilterBar
          search={search}
          onSearchChange={setSearch}
          searchPlaceholder="Filter sample items..."
          filters={[
            {
              id: "severity",
              label: "Filter by severity",
              value: severity,
              onChange: setSeverity,
              options: [
                { value: "all", label: "All severities" },
                { value: "low", label: "Low" },
                { value: "medium", label: "Medium" },
                { value: "high", label: "High" },
                { value: "critical", label: "Critical" },
              ],
            },
            {
              id: "status",
              label: "Filter by status",
              value: status,
              onChange: setStatus,
              options: [
                { value: "all", label: "All statuses" },
                { value: "reported", label: "Reported" },
                { value: "in-progress", label: "In progress" },
                { value: "resolved", label: "Resolved" },
              ],
            },
          ]}
          onReset={() => {
            setSearch("");
            setSeverity("all");
            setStatus("all");
          }}
          actions={
            <Button size="sm" onClick={() => toast("Filter bar action clicked", "info")}>
              <Plus className="size-4" aria-hidden />
              Apply
            </Button>
          }
        />
        <p className="font-mono text-xs text-ink-soft">
          Live filter state: search=&quot;{search || "none"}&quot; · severity={severity} · status={status}
        </p>

        <Card className="grid gap-5 md:grid-cols-2">
          <Input
            label="Incident title"
            placeholder="e.g., Road obstruction near River Bridge"
            hint="Use a concise, clear summary."
            value={titleValue}
            onChange={(event) => setTitleValue(event.target.value)}
          />
          <Select label="Severity level" defaultValue="medium">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </Select>
          <Input
            label="Location (error example)"
            defaultValue=""
            error="Location is required before submitting."
          />
          <Textarea
            label="Situation details"
            placeholder="Describe immediate access conditions and assistance needed..."
          />
        </Card>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-navy">Tabs, Modal, Toast & ProfileMenu</h2>
        <Card className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
              <Button variant="outline" onClick={() => toast("Sample status notification", "success")}>
                <Bell className="size-4" aria-hidden />
                Show Toast
              </Button>
            </div>
            <ProfileMenu
              name="Asha Rao"
              email="asha.rao@example.org"
              items={[
                { label: "Profile preview", onSelect: () => toast("Profile selected", "info") },
                { label: "Back to home", href: "/" },
              ]}
            />
          </div>

          <Tabs
            label="Preview tabs"
            tabs={[
              {
                id: "overview",
                label: "Overview",
                content: (
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="teal">Tab 1 active</Badge>
                    <SeverityBadge severity="high" />
                    <StatusBadge status="in-progress" />
                  </div>
                ),
              },
              {
                id: "guidance",
                label: "Guidance",
                content: (
                  <CardText>
                    Arrow keys switch between tabs cleanly, and focus outlines stay clearly visible.
                  </CardText>
                ),
              },
              {
                id: "notes",
                label: "Notes",
                content: (
                  <CardTitle>Temporary preview tab content for accessibility verification.</CardTitle>
                ),
              },
            ]}
          />
        </Card>

        <Modal
          open={modalOpen}
          title="Sample confirmation dialog"
          description="Accessible modal with Escape key support, focus management, and scroll lock."
          onClose={() => setModalOpen(false)}
        >
          <p className="text-sm text-ink-soft">
            This dialog verifies modal rendering, backdrop contrast, and keyboard dismissal.
          </p>
          <div className="mt-6 flex justify-end gap-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setModalOpen(false);
                toast("Dialog action confirmed", "success");
              }}
            >
              Confirm
            </Button>
          </div>
        </Modal>
      </section>
    </div>
  );
}
