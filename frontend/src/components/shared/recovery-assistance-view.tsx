"use client";

import { useMemo, useState } from "react";
import { Check, ClipboardCopy, HeartHandshake, Home, MapPin } from "lucide-react";
import { DataTable, type DataColumn } from "@/components/shared/data-table";
import { DetailPanel } from "@/components/shared/detail-panel";
import { PageHeader } from "@/components/shared/page-header";
import { SampleDataNotice } from "@/components/shared/sample-data-notice";
import { SearchFilterBar } from "@/components/shared/search-filter-bar";
import { StatCard } from "@/components/shared/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

type ProgrammeStatus = "open" | "verification" | "scheduled";
type AidDomain = "Housing Repair" | "Livelihood & Tools" | "Documents & ID" | "Health & Schooling";

type AssistanceProgramme = {
  id: string;
  title: string;
  domain: AidDomain;
  deskLocation: string;
  hours: string;
  status: ProgrammeStatus;
  eligibility: string;
  documentsNeeded: string[];
};

const programmes: AssistanceProgramme[] = [
  { id: "SMP-AID-01", title: "Minor housing & drainage repair grant", domain: "Housing Repair", deskLocation: "Ward 2 & Ward 6 Relief Desks (Sample)", hours: "09:30–17:00 daily (Sample)", status: "open", eligibility: "Households verified in the ward damage survey with floodwater entry or roof damage (Sample).", documentsNeeded: ["Ward survey slip (or family ID)", "Bank passbook / account details", "2 photos of repair area if available"] },
  { id: "SMP-AID-02", title: "Artisan, vendor & small-shop restart toolkit", domain: "Livelihood & Tools", deskLocation: "Central Civic Hub Annex (Sample)", hours: "10:00–16:30 Mon–Sat (Sample)", status: "open", eligibility: "Self-employed artisans, street vendors, and micro-shops whose tools or stock were damaged (Sample).", documentsNeeded: ["Municipal vendor/trade card or local witness note", "Photo ID", "Brief list of lost tools"] },
  { id: "SMP-AID-03", title: "One-stop lost ID, ration card & birth certificate camp", domain: "Documents & ID", deskLocation: "Civic High School Hall · Sector N1 (Sample)", hours: "10:00–16:00 Thu–Sun (Sample)", status: "open", eligibility: "Any resident whose household documents were lost or water-damaged during evacuation (Sample).", documentsNeeded: ["Any surviving photocopy or mobile photo (optional)", "Self-declaration form provided at the desk"] },
  { id: "SMP-AID-04", title: "School uniform, book & clinic follow-up support", domain: "Health & Schooling", deskLocation: "East Basin Community School (Sample)", hours: "09:00–15:00 Mon–Fri (Sample)", status: "scheduled", eligibility: "School-going children and residents needing replacement prescription glasses or chronic meds (Sample).", documentsNeeded: ["School name & class", "Existing prescription if replacing medicines"] },
];

const statusTone: Record<ProgrammeStatus, "teal" | "amber" | "neutral"> = { open: "teal", verification: "amber", scheduled: "neutral" };
const statusLabel: Record<ProgrammeStatus, string> = { open: "Walk-in open", verification: "Verification", scheduled: "Scheduled camp" };

export function RecoveryAssistanceView() {
  const toast = useToast();
  const [search, setSearch] = useState("");
  const [domain, setDomain] = useState("all");
  const [selected, setSelected] = useState<AssistanceProgramme | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return programmes.filter((p) => {
      if (q && !`${p.title} ${p.deskLocation} ${p.eligibility} ${p.id}`.toLowerCase().includes(q)) return false;
      if (domain !== "all" && p.domain !== domain) return false;
      return true;
    });
  }, [search, domain]);

  async function copyGuidance(item: AssistanceProgramme) {
    const text = [
      `${item.title} (${item.id} · Sample guidance)`,
      `Where: ${item.deskLocation}`,
      `Hours: ${item.hours}`,
      `Eligibility: ${item.eligibility}`,
      `Bring: ${item.documentsNeeded.join("; ")}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      toast("Programme guidance copied to clipboard.", "success");
      window.setTimeout(() => setCopiedId(null), 2500);
    } catch {
      toast("Could not copy automatically.", "error");
    }
  }

  const columns: DataColumn<AssistanceProgramme>[] = [
    { id: "id", header: "Code", className: "font-mono text-xs whitespace-nowrap text-ink-soft", cell: (r) => r.id },
    {
      id: "prog",
      header: "Support programme & desk",
      cell: (r) => (
        <div className="min-w-[14rem]">
          <p className="font-semibold text-navy">{r.title}</p>
          <p className="mt-0.5 text-xs text-ink-soft">{r.deskLocation}</p>
        </div>
      ),
    },
    { id: "domain", header: "Focus", className: "hidden md:table-cell", cell: (r) => <Badge tone="neutral" className="text-xs normal-case">{r.domain}</Badge> },
    { id: "status", header: "Desk status", cell: (r) => <Badge tone={statusTone[r.status]}>{statusLabel[r.status]}</Badge> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Recovery Workspace"
        title="Household & community assistance"
        description="Plain-language guide to repair grants, livelihood toolkits, document camps, and family support desks."
      />

      <SampleDataNotice message="Assistance desk locations, hours, and grant names below are illustrative Sample data. Confirm official relief camps with your local ward or municipal office." />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Active aid programmes (Sample)" value={programmes.length} hint="Sample data" icon={HeartHandshake} tone="teal" />
        <StatCard label="Open walk-in desks (Sample)" value={programmes.filter((p) => p.status === "open").length} hint="Sample data" icon={Home} tone="navy" />
        <StatCard label="No-fee application" value="100%" hint="Official desks never charge" icon={MapPin} tone="amber" />
      </div>

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search assistance programmes"
        searchPlaceholder="Search grant, documents, tools, or ward..."
        filters={[
          {
            id: "domain",
            label: "Support area",
            value: domain,
            onChange: setDomain,
            options: [
              { value: "all", label: "All support areas" },
              { value: "Housing Repair", label: "Housing Repair" },
              { value: "Livelihood & Tools", label: "Livelihood & Tools" },
              { value: "Documents & ID", label: "Documents & ID" },
              { value: "Health & Schooling", label: "Health & Schooling" },
            ],
          },
        ]}
        onReset={() => {
          setSearch("");
          setDomain("all");
        }}
      />

      <DataTable
        caption={`Community assistance directory (${filtered.length} Sample data programmes) — click any programme to see what to bring`}
        columns={columns}
        rows={filtered}
        getRowKey={(r) => r.id}
        selectedKey={selected?.id}
        onSelectRow={setSelected}
      />

      <DetailPanel
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        eyebrow={selected ? `${selected.id} · SAMPLE DATA` : undefined}
        title={selected?.title ?? "Assistance detail"}
        badges={selected ? <><Badge tone="amber" className="text-xs">Sample data</Badge><Badge tone={statusTone[selected.status]}>{statusLabel[selected.status]}</Badge></> : null}
        footer={
          selected ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Button size="sm" variant="secondary" onClick={() => copyGuidance(selected)}>
                {copiedId === selected.id ? <Check className="size-4" aria-hidden /> : <ClipboardCopy className="size-4" aria-hidden />}
                {copiedId === selected.id ? "Copied guidance" : "Copy desk checklist"}
              </Button>
              <Button variant="outline" size="sm" onClick={() => setSelected(null)}>Close</Button>
            </div>
          ) : null
        }
      >
        {selected ? (
          <>
            <div className="space-y-1.5 rounded-xl border border-line bg-ivory/75 p-4 text-sm">
              <p className="flex items-center gap-2 text-navy"><MapPin className="size-4 text-teal-deep" aria-hidden />{selected.deskLocation}</p>
              <p className="pl-6 font-mono text-xs text-ink-soft">Desk hours: {selected.hours}</p>
            </div>
            <div className="space-y-1.5">
              <h3 className="font-mono text-xs tracking-wide text-navy">WHO CAN APPLY (SAMPLE)</h3>
              <p className="rounded-xl border border-line bg-paper p-4 text-sm leading-relaxed text-ink">{selected.eligibility}</p>
            </div>
            <div>
              <h3 className="font-mono text-xs tracking-wide text-navy">WHAT TO BRING (SAMPLE)</h3>
              <ul className="mt-2 space-y-1.5 rounded-xl border border-line bg-ivory/65 p-4 text-sm text-navy">
                {selected.documentsNeeded.map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : null}
      </DetailPanel>
    </div>
  );
}
