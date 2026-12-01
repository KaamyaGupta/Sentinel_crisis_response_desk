import { Inbox, TriangleAlert } from "lucide-react";

export function EmptyState({
  title,
  message,
  action,
}: {
  title: string;
  message: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="surface flex flex-col items-start gap-3 px-6 py-10">
      <span className="grid size-11 place-items-center rounded-full bg-teal-soft text-teal-deep">
        <Inbox className="size-5" aria-hidden />
      </span>
      <h3 className="text-lg font-semibold text-navy">{title}</h3>
      <p className="max-w-md text-sm leading-relaxed text-ink-soft">{message}</p>
      {action}
    </div>
  );
}

export function LoadingState({ label = "Loading" }: { label?: string }) {
  return (
    <div className="surface space-y-3 p-5" role="status" aria-live="polite">
      <span className="sr-only">{label}</span>
      <div className="h-4 w-1/3 animate-pulse rounded bg-mist" />
      <div className="h-4 w-full animate-pulse rounded bg-mist" />
      <div className="h-4 w-5/6 animate-pulse rounded bg-mist" />
    </div>
  );
}

export function ErrorState({
  title,
  message,
  action,
}: {
  title: string;
  message: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="surface flex flex-col items-start gap-3 border-alert/30 px-6 py-8" role="alert">
      <span className="grid size-11 place-items-center rounded-full bg-alert-soft text-alert-deep">
        <TriangleAlert className="size-5" aria-hidden />
      </span>
      <h3 className="text-lg font-semibold text-navy">{title}</h3>
      <p className="max-w-md text-sm leading-relaxed text-ink-soft">{message}</p>
      {action}
    </div>
  );
}
