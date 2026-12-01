import { useId } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

const controlClass =
  "h-11 w-full rounded-lg border border-line bg-paper px-3 text-sm text-ink placeholder:text-ink-soft";

export function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-navy">
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-sm text-alert-deep" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="text-sm text-ink-soft">{hint}</p>
      ) : null}
    </div>
  );
}

export function TextInput({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(controlClass, className)} {...props} />;
}

export function TextArea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(controlClass, "h-auto min-h-28 py-3", className)}
      {...props}
    />
  );
}

export function SelectInput({ className, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(controlClass, className)} {...props} />;
}

export function SearchInput({
  label,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="relative block min-w-0 flex-1">
      <span className="sr-only">{label}</span>
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-soft" aria-hidden />
      <input
        type="search"
        className={cn(controlClass, "pl-9", className)}
        placeholder={props.placeholder ?? label}
        {...props}
      />
    </label>
  );
}

export function FilterSelect({
  label,
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  return (
    <label className="block min-w-[10rem]">
      <span className="sr-only">{label}</span>
      <select aria-label={label} className={cn(controlClass, className)} {...props}>
        {children}
      </select>
    </label>
  );
}

type LabeledFieldProps = {
  label: string;
  hint?: string;
  error?: string;
};

export function Input({
  label,
  hint,
  error,
  id,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & LabeledFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <Field label={label} htmlFor={fieldId} hint={hint} error={error}>
      <TextInput id={fieldId} aria-invalid={error ? true : undefined} className={className} {...props} />
    </Field>
  );
}

export function Select({
  label,
  hint,
  error,
  id,
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & LabeledFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <Field label={label} htmlFor={fieldId} hint={hint} error={error}>
      <SelectInput id={fieldId} aria-invalid={error ? true : undefined} className={className} {...props}>
        {children}
      </SelectInput>
    </Field>
  );
}

export function Textarea({
  label,
  hint,
  error,
  id,
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & LabeledFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <Field label={label} htmlFor={fieldId} hint={hint} error={error}>
      <TextArea id={fieldId} aria-invalid={error ? true : undefined} className={className} {...props} />
    </Field>
  );
}
