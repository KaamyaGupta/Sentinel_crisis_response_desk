"use client";

import { useState } from "react";
import { Check, ClipboardCopy, Info, RotateCcw, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select, Textarea } from "@/components/ui/forms";

type Values = { name: string; email: string; topic: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { name: "", email: "", topic: "", message: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (!v.topic) e.topic = "Please choose a topic.";
  if (v.message.trim().length < 20) e.message = "Please write at least 20 characters so we understand your request.";
  return e;
}

export function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  function update<K extends keyof Values>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) setSubmitted(true);
  }

  async function copyMessage() {
    const text = `Name: ${values.name}\nEmail: ${values.email}\nTopic: ${values.topic}\n\n${values.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  if (submitted) {
    return (
      <Card className="space-y-5 p-6 sm:p-8" aria-live="polite">
        <div className="flex items-start gap-3 rounded-xl border border-amber/40 bg-amber-soft/60 p-4">
          <Info className="mt-0.5 size-5 shrink-0 text-amber-deep" aria-hidden />
          <div>
            <h2 className="text-base font-semibold text-navy">Message sending is not connected yet</h2>
            <p className="mt-1 text-sm leading-relaxed text-ink">
              Your message passed validation, but it has <strong>not been sent</strong>. The platform does not have a contact service yet. Please copy your message and share it through your organisation&apos;s usual channel.
            </p>
          </div>
        </div>

        <dl className="space-y-2 rounded-xl border border-line bg-ivory/70 p-4 text-sm">
          <div className="flex gap-2"><dt className="w-16 shrink-0 text-ink-soft">Name</dt><dd className="text-navy">{values.name}</dd></div>
          <div className="flex gap-2"><dt className="w-16 shrink-0 text-ink-soft">Email</dt><dd className="text-navy">{values.email}</dd></div>
          <div className="flex gap-2"><dt className="w-16 shrink-0 text-ink-soft">Topic</dt><dd className="text-navy">{values.topic}</dd></div>
          <div className="border-t border-line pt-2 whitespace-pre-wrap text-navy">{values.message}</div>
        </dl>

        <div className="flex flex-wrap gap-2">
          <Button onClick={copyMessage} variant="secondary">
            {copied ? <Check className="size-4" aria-hidden /> : <ClipboardCopy className="size-4" aria-hidden />}
            {copied ? "Copied" : "Copy message"}
          </Button>
          <Button variant="outline" onClick={() => setSubmitted(false)}>Edit message</Button>
          <Button
            variant="ghost"
            onClick={() => {
              setValues(empty);
              setSubmitted(false);
            }}
          >
            <RotateCcw className="size-4" aria-hidden />
            Start over
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 sm:p-8">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="Your name" autoComplete="name" value={values.name} onChange={(e) => update("name", e.target.value)} error={errors.name} required />
          <Input label="Email" type="email" autoComplete="email" value={values.email} onChange={(e) => update("email", e.target.value)} error={errors.email} required />
        </div>
        <Select label="Topic" value={values.topic} onChange={(e) => update("topic", e.target.value)} error={errors.topic} required>
          <option value="">Choose a topic</option>
          <option value="Agency or NGO onboarding">Agency or NGO onboarding</option>
          <option value="Account or sign-in help">Account or sign-in help</option>
          <option value="Feedback on the platform">Feedback on the platform</option>
          <option value="Other">Other</option>
        </Select>
        <Textarea
          label="Message"
          rows={6}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          error={errors.message}
          hint={`${values.message.trim().length} characters · minimum 20`}
          required
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-ink-soft">Not for emergencies. In danger, call 112.</p>
          <Button type="submit" size="lg">
            <Send className="size-4" aria-hidden />
            Check and continue
          </Button>
        </div>
      </form>
    </Card>
  );
}
