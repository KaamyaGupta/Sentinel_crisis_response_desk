"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

export function DetailPanel({
  open,
  title,
  eyebrow,
  badges,
  onClose,
  footer,
  children,
}: {
  open: boolean;
  title: string;
  eyebrow?: string;
  badges?: React.ReactNode;
  onClose: () => void;
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close detail panel"
        className="absolute inset-0 bg-navy/35 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-line bg-paper shadow-xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line bg-ivory/75 px-6 py-5">
          <div className="min-w-0 space-y-1.5">
            {eyebrow ? (
              <p className="font-mono text-xs tracking-wide text-teal-deep">{eyebrow}</p>
            ) : null}
            <h2 id={titleId} className="text-xl font-semibold text-navy">
              {title}
            </h2>
            {badges ? <div className="flex flex-wrap items-center gap-2 pt-1">{badges}</div> : null}
          </div>
          <button
            ref={closeRef}
            type="button"
            className="grid size-10 shrink-0 place-items-center rounded-lg text-navy hover:bg-mist"
            onClick={onClose}
            aria-label="Close panel"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">{children}</div>

        {footer ? (
          <div className="border-t border-line bg-ivory/75 px-6 py-4">{footer}</div>
        ) : null}
      </aside>
    </div>
  );
}
