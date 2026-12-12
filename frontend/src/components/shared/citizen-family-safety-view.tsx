"use client";

import { useEffect, useState } from "react";
import { Check, CheckCircle2, ClipboardCopy, Phone, Plus, Save, Trash2, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardText, CardTitle } from "@/components/ui/card";
import { Input, Select, Textarea } from "@/components/ui/forms";
import { useToast } from "@/components/ui/toast";
import { getStoredUser } from "@/lib/auth";
import { cn, formatDateTime } from "@/lib/utils";

const FAMILY_PLAN_KEY = "disaster_family_plan";

type FamilyMember = {
  id: string;
  name: string;
  relation: string;
  phone: string;
  safe: boolean;
};

type FamilyPlanData = {
  status: string;
  statusNote: string;
  primaryPoint: string;
  fallbackPoint: string;
  careNotes: string;
  members: FamilyMember[];
};

const defaultPlan: FamilyPlanData = {
  status: "Safe at home",
  statusNote: "",
  primaryPoint: "",
  fallbackPoint: "",
  careNotes: "",
  members: [],
};

const checkInOptions = [
  "Safe at home",
  "At safe shelter / high ground",
  "En route to agreed meeting point",
  "Need non-urgent family contact",
];

export function CitizenFamilySafetyView() {
  const toast = useToast();
  const [plan, setPlan] = useState<FamilyPlanData>(defaultPlan);
  const [loaded, setLoaded] = useState(false);
  const [userName, setUserName] = useState("Household member");
  const [copied, setCopied] = useState(false);

  const [memberName, setMemberName] = useState("");
  const [memberRelation, setMemberRelation] = useState("");
  const [memberPhone, setMemberPhone] = useState("");
  const [memberError, setMemberError] = useState<string | null>(null);

  useEffect(() => {
    const user = getStoredUser();
    if (user?.name) setUserName(user.name);
    try {
      const raw = localStorage.getItem(FAMILY_PLAN_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<FamilyPlanData>;
        setPlan({
          ...defaultPlan,
          ...parsed,
          members: Array.isArray(parsed.members) ? parsed.members : [],
        });
      }
    } catch {
      // Ignore malformed local state.
    }
    setLoaded(true);
  }, []);

  function persist(next: FamilyPlanData, notify?: string) {
    setPlan(next);
    try {
      localStorage.setItem(FAMILY_PLAN_KEY, JSON.stringify(next));
      if (notify) toast(notify, "success");
    } catch {
      if (notify) toast("Updated for this session.", "info");
    }
  }

  const smsText = `[Safety Check-In] ${userName}: ${plan.status}.${
    plan.statusNote.trim() ? ` Location/Note: ${plan.statusNote.trim()}.` : ""
  } (${formatDateTime(new Date())})`;

  async function copyCheckIn() {
    try {
      await navigator.clipboard.writeText(smsText);
      setCopied(true);
      toast("Check-in message copied for SMS or chat.", "success");
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      toast("Could not copy automatically — select the message text to copy.", "error");
    }
  }

  function handleAddMember(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!memberName.trim() || !memberPhone.trim()) {
      setMemberError("Enter both a name and phone number.");
      return;
    }
    setMemberError(null);
    const nextMember: FamilyMember = {
      id: `${Date.now()}`,
      name: memberName.trim(),
      relation: memberRelation.trim() || "Family / Contact",
      phone: memberPhone.trim(),
      safe: false,
    };
    persist({ ...plan, members: [...plan.members, nextMember] }, "Contact added to local plan.");
    setMemberName("");
    setMemberRelation("");
    setMemberPhone("");
  }

  function toggleMemberSafe(id: string) {
    const members = plan.members.map((m) => (m.id === id ? { ...m, safe: !m.safe } : m));
    persist({ ...plan, members });
  }

  function removeMember(id: string) {
    persist(
      { ...plan, members: plan.members.filter((m) => m.id !== id) },
      "Contact removed.",
    );
  }

  if (!loaded) return null;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="space-y-5 p-5 sm:p-6 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle>Personal check-in message</CardTitle>
              <CardText>Prepare a short, clear status message to text relatives when voice calls are congested.</CardText>
            </div>
            <Badge tone="teal" className="text-xs normal-case">Saved on this device</Badge>
          </div>

          <Select
            label="My current status"
            value={plan.status}
            onChange={(e) => persist({ ...plan, status: e.target.value })}
          >
            {checkInOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </Select>

          <Input
            label="Current location or short note (optional)"
            placeholder="e.g., At Civic High School Gate 2, phone at 60%"
            value={plan.statusNote}
            onChange={(e) => persist({ ...plan, statusNote: e.target.value })}
          />

          <div className="rounded-xl border border-line bg-ivory/75 p-4">
            <p className="font-mono text-xs text-ink-soft">READY TO SEND VIA SMS OR CHAT</p>
            <p className="mt-1.5 text-sm leading-relaxed text-navy">{smsText}</p>
          </div>

          <Button onClick={copyCheckIn} variant="secondary">
            {copied ? <Check className="size-4" aria-hidden /> : <ClipboardCopy className="size-4" aria-hidden />}
            {copied ? "Copied to clipboard" : "Copy check-in message"}
          </Button>
        </Card>

        <Card className="space-y-4 p-5 sm:p-6 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>Agreed meeting points &amp; care notes</CardTitle>
            <Badge tone="neutral" className="text-xs normal-case">Local browser storage</Badge>
          </div>

          <Input
            label="Primary neighbourhood meeting spot"
            placeholder="e.g., Ward 4 Community Park flagpole"
            value={plan.primaryPoint}
            onChange={(e) => setPlan({ ...plan, primaryPoint: e.target.value })}
          />
          <Input
            label="Out-of-neighbourhood fallback spot"
            placeholder="e.g., Civic High School Elevated Shelter"
            value={plan.fallbackPoint}
            onChange={(e) => setPlan({ ...plan, fallbackPoint: e.target.value })}
          />
          <Textarea
            label="Household medical, mobility, or pet notes"
            placeholder="Regular prescriptions, blood group, mobility aids, or pet carrier reminders..."
            value={plan.careNotes}
            onChange={(e) => setPlan({ ...plan, careNotes: e.target.value })}
          />
          <Button variant="outline" onClick={() => persist(plan, "Household meeting plan saved on this device.")}>
            <Save className="size-4" aria-hidden />
            Save meeting plan
          </Button>
        </Card>
      </div>

      <Card className="space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Users className="size-5 text-teal-deep" aria-hidden />
            <div>
              <CardTitle>Emergency family &amp; out-of-area contacts</CardTitle>
              <p className="text-xs text-ink-soft">Include at least one relative in another city to relay messages.</p>
            </div>
          </div>
          <span className="font-mono text-xs text-teal-deep">
            {plan.members.filter((m) => m.safe).length}/{plan.members.length} marked safe
          </span>
        </div>

        <form onSubmit={handleAddMember} className="grid gap-3 rounded-xl border border-line bg-ivory/65 p-4 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-4">
            <Input label="Name" placeholder="Meera Sharma" value={memberName} onChange={(e) => setMemberName(e.target.value)} />
          </div>
          <div className="sm:col-span-3">
            <Input label="Relation / role" placeholder="Out-of-city relay" value={memberRelation} onChange={(e) => setMemberRelation(e.target.value)} />
          </div>
          <div className="sm:col-span-3">
            <Input label="Phone" type="tel" placeholder="+91 98765 43210" value={memberPhone} onChange={(e) => setMemberPhone(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" className="w-full">
              <Plus className="size-4" aria-hidden />
              Add
            </Button>
          </div>
          {memberError ? <p className="text-sm text-alert-deep sm:col-span-12">{memberError}</p> : null}
        </form>

        {plan.members.length === 0 ? (
          <p className="text-sm text-ink-soft">
            No household contacts saved on this device yet. Add relatives above to keep numbers accessible and track check-ins.
          </p>
        ) : (
          <ul className="divide-y divide-line">
            {plan.members.map((member) => (
              <li key={member.id} className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-semibold text-navy">{member.name}</p>
                  <p className="text-xs text-ink-soft">
                    {member.relation} · <span className="font-mono text-navy">{member.phone}</span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleMemberSafe(member.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                      member.safe
                        ? "bg-teal-soft text-teal-deep"
                        : "bg-mist text-navy hover:bg-ivory-deep",
                    )}
                  >
                    <CheckCircle2 className="size-3.5" aria-hidden />
                    {member.safe ? "Checked in safe" : "Mark checked in"}
                  </button>
                  <Button href={`tel:${member.phone}`} variant="outline" size="sm">
                    <Phone className="size-3.5" aria-hidden />
                    Call
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label={`Remove ${member.name}`}
                    onClick={() => removeMember(member.id)}
                  >
                    <Trash2 className="size-4 text-ink-soft" aria-hidden />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
