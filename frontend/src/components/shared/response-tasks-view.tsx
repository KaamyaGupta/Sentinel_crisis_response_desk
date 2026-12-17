"use client";

import { useMemo, useState } from "react";
import { MapPin, Plus, Users } from "lucide-react";
import { DataTable, type DataColumn } from "@/components/shared/data-table";
import { DetailPanel } from "@/components/shared/detail-panel";
import { PageHeader } from "@/components/shared/page-header";
import { SampleDataNotice } from "@/components/shared/sample-data-notice";
import { SearchFilterBar } from "@/components/shared/search-filter-bar";
import { Badge, SeverityBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/forms";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import type { Severity } from "@/types";

type TaskState = "queued" | "dispatched" | "on-site" | "completed";
type Discipline = "Search & Rescue" | "Medical & Triage" | "Relief & Water" | "Shelter & Access";

type FieldTask = {
  id: string;
  title: string;
  discipline: Discipline;
  sector: string;
  team: string;
  priority: Severity;
  state: TaskState;
  notes: string;
  updated: string;
};

const initialTasks: FieldTask[] = [
  { id: "SMP-TSK-201", title: "Boat evacuation & life-jacket sweep along embankment lane", discipline: "Search & Rescue", sector: "Sector N1 · North River Ward (Sample)", team: "SAR Boat Unit 2 (Sample)", priority: "critical", state: "on-site", notes: "Sample dispatch · Prioritise ground-floor elderly households near culvert 4.", updated: "Sample · 14 mins ago" },
  { id: "SMP-TSK-202", title: "Mobile triage & insulin cold-box restock at Ward 6 Hall", discipline: "Medical & Triage", sector: "Sector E3 · East Lowland Basin (Sample)", team: "Mobile Medical Van B (Sample)", priority: "high", state: "dispatched", notes: "Sample dispatch · Coordinate handover with shelter nurse desk.", updated: "Sample · 32 mins ago" },
  { id: "SMP-TSK-203", title: "Potable water tanker & chlorine tablet drop", discipline: "Relief & Water", sector: "Sector S4 · South Transit Depot (Sample)", team: "Municipal Water Unit 5 (Sample)", priority: "medium", state: "queued", notes: "Sample dispatch · Stage two 5,000L bladders at Bay B forecourt.", updated: "Sample · 50 mins ago" },
  { id: "SMP-TSK-204", title: "Generator & ramp safety verification at Civic High School", discipline: "Shelter & Access", sector: "Sector N1 · Civic High School (Sample)", team: "Civic Engineering Volunteer Crew (Sample)", priority: "low", state: "completed", notes: "Sample dispatch · Fuel level verified and ramp lighting active.", updated: "Sample · 2 hrs ago" },
];

const stateTone: Record<TaskState, "neutral" | "amber" | "teal"> = {
  queued: "neutral",
  dispatched: "amber",
  "on-site": "amber",
  completed: "teal",
};

const stateLabel: Record<TaskState, string> = {
  queued: "Queued",
  dispatched: "Dispatched",
  "on-site": "On site",
  completed: "Completed",
};

const disciplineOptions: Discipline[] = ["Search & Rescue", "Medical & Triage", "Relief & Water", "Shelter & Access"];

export function ResponseTasksView() {
  const toast = useToast();
  const [tasks, setTasks] = useState<FieldTask[]>(initialTasks);
  const [search, setSearch] = useState("");
  const [discipline, setDiscipline] = useState("all");
  const [taskState, setTaskState] = useState("all");
  const [selected, setSelected] = useState<FieldTask | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newDiscipline, setNewDiscipline] = useState<Discipline>("Search & Rescue");
  const [newSector, setNewSector] = useState("");
  const [newPriority, setNewPriority] = useState<Severity>("high");
  const [newNotes, setNewNotes] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tasks.filter((t) => {
      if (q && !`${t.title} ${t.sector} ${t.team} ${t.id}`.toLowerCase().includes(q)) return false;
      if (discipline !== "all" && t.discipline !== discipline) return false;
      if (taskState !== "all" && t.state !== taskState) return false;
      return true;
    });
  }, [tasks, search, discipline, taskState]);

  function updateTaskState(id: string, nextState: TaskState) {
    const patch = (t: FieldTask) => (t.id === id ? { ...t, state: nextState, updated: "Sample · Just now" } : t);
    setTasks((prev) => prev.map(patch));
    setSelected((prev) => (prev ? patch(prev) : null));
    toast(`Sample task updated to ${stateLabel[nextState]}.`, "success");
  }

  function handleAddSampleTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newTitle.trim() || !newSector.trim()) return;
    const item: FieldTask = {
      id: `SMP-TSK-${205 + tasks.length}`,
      title: newTitle.trim(),
      discipline: newDiscipline,
      sector: `${newSector.trim()} (Sample)`,
      team: "Unassigned Field Unit (Sample)",
      priority: newPriority,
      state: "queued",
      notes: newNotes.trim() || "Sample session task created locally.",
      updated: "Sample · Just now",
    };
    setTasks((prev) => [item, ...prev]);
    setNewTitle("");
    setNewSector("");
    setNewNotes("");
    setCreateOpen(false);
    toast("Added sample task for this browser session.", "success");
  }

  const columns: DataColumn<FieldTask>[] = [
    { id: "id", header: "Task ID", className: "font-mono text-xs whitespace-nowrap text-ink-soft", cell: (row) => row.id },
    {
      id: "task",
      header: "Task & sector",
      cell: (row) => (
        <div className="min-w-[14rem]">
          <p className="font-semibold text-navy">{row.title}</p>
          <p className="mt-0.5 text-xs text-ink-soft">{row.sector}</p>
        </div>
      ),
    },
    {
      id: "discipline",
      header: "Discipline",
      className: "hidden md:table-cell",
      cell: (row) => <Badge tone="neutral" className="text-xs normal-case">{row.discipline}</Badge>,
    },
    { id: "priority", header: "Priority", cell: (row) => <SeverityBadge severity={row.priority} /> },
    { id: "state", header: "State", cell: (row) => <Badge tone={stateTone[row.state]}>{stateLabel[row.state]}</Badge> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Unified Response"
        title="Field task dispatch"
        description="Coordinate rescue, medical, relief, and shelter tasks across sectors."
        actions={
          <Button size="sm" onClick={() => setCreateOpen(true)}>
            <Plus className="size-4" aria-hidden />
            New task (Sample)
          </Button>
        }
      />

      <SampleDataNotice message="The backend does not provide a dedicated task microservice yet. Rows below are illustrative Sample data; changes apply to your current browser session only." />

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search tasks"
        searchPlaceholder="Search task, sector, squad, or ID..."
        filters={[
          {
            id: "discipline",
            label: "Discipline",
            value: discipline,
            onChange: setDiscipline,
            options: [{ value: "all", label: "All disciplines" }, ...disciplineOptions.map((d) => ({ value: d, label: d }))],
          },
          {
            id: "state",
            label: "Task state",
            value: taskState,
            onChange: setTaskState,
            options: [
              { value: "all", label: "All states" },
              { value: "queued", label: "Queued" },
              { value: "dispatched", label: "Dispatched" },
              { value: "on-site", label: "On site" },
              { value: "completed", label: "Completed" },
            ],
          },
        ]}
        onReset={() => {
          setSearch("");
          setDiscipline("all");
          setTaskState("all");
        }}
      />

      <DataTable
        caption={`Field task board (${filtered.length} Sample data rows) — click a row to inspect or update session state`}
        columns={columns}
        rows={filtered}
        getRowKey={(row) => row.id}
        selectedKey={selected?.id}
        onSelectRow={setSelected}
      />

      <DetailPanel
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        eyebrow={selected ? `${selected.id} · SAMPLE DATA` : undefined}
        title={selected?.title ?? "Task detail"}
        badges={
          selected ? (
            <>
              <Badge tone="amber" className="text-xs">Sample data</Badge>
              <SeverityBadge severity={selected.priority} />
              <Badge tone={stateTone[selected.state]}>{stateLabel[selected.state]}</Badge>
            </>
          ) : null
        }
        footer={<div className="flex justify-end"><Button variant="outline" size="sm" onClick={() => setSelected(null)}>Close</Button></div>}
      >
        {selected ? (
          <>
            <div className="space-y-2 rounded-xl border border-line bg-ivory/75 p-4 text-sm">
              <p className="flex items-center gap-2 text-navy"><MapPin className="size-4 text-teal-deep" aria-hidden />{selected.sector}</p>
              <p className="flex items-center gap-2 text-ink-soft"><Users className="size-4 text-teal-deep" aria-hidden />{selected.team} · {selected.discipline}</p>
              <p className="font-mono text-xs text-ink-soft">{selected.updated}</p>
            </div>
            <p className="rounded-xl border border-line bg-paper p-4 text-sm leading-relaxed text-ink">{selected.notes}</p>
            <Select label="Update session task state (Sample)" value={selected.state} onChange={(e) => updateTaskState(selected.id, e.target.value as TaskState)}>
              <option value="queued">Queued</option>
              <option value="dispatched">Dispatched</option>
              <option value="on-site">On site</option>
              <option value="completed">Completed</option>
            </Select>
          </>
        ) : null}
      </DetailPanel>

      <Modal open={createOpen} title="Add sample field task" description="Creates an illustrative task in this browser session (not persisted to a backend)." onClose={() => setCreateOpen(false)}>
        <form onSubmit={handleAddSampleTask} className="space-y-4">
          <Input label="Task objective" placeholder="e.g., Clear fallen tree across Ward 4 clinic lane" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} required />
          <div className="grid gap-4 sm:grid-cols-2">
            <Select label="Discipline" value={newDiscipline} onChange={(e) => setNewDiscipline(e.target.value as Discipline)}>
              {disciplineOptions.map((d) => <option key={d} value={d}>{d}</option>)}
            </Select>
            <Select label="Priority" value={newPriority} onChange={(e) => setNewPriority(e.target.value as Severity)}>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </Select>
          </div>
          <Input label="Sector or location" placeholder="Sector C2 · Clinic Lane" value={newSector} onChange={(e) => setNewSector(e.target.value)} required />
          <Textarea label="Dispatch notes" placeholder="Equipment or coordination instructions..." value={newNotes} onChange={(e) => setNewNotes(e.target.value)} />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button type="submit">Add sample task</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
