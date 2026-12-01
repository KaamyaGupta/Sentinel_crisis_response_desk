"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "info" | "success" | "error";

type ToastItem = {
  id: number;
  message: string;
  tone: Tone;
};

type ToastContextValue = (message: string, tone?: Tone) => void;

const ToastContext = createContext<ToastContextValue | null>(null);

const tones: Record<Tone, string> = {
  info: "border-line",
  success: "border-teal",
  error: "border-alert",
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const push = useCallback(
    (message: string, tone: Tone = "info") => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((current) => [...current, { id, message, tone }].slice(-4));
      window.setTimeout(() => dismiss(id), 4200);
    },
    [dismiss],
  );

  const value = useMemo(() => push, [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-[min(100%-2rem,22rem)] flex-col gap-2"
        aria-live="polite"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              "pointer-events-auto flex items-start justify-between gap-3 rounded-lg border bg-paper px-4 py-3 text-sm text-navy shadow-sm",
              tones[toast.tone],
            )}
          >
            <p>{toast.message}</p>
            <button
              type="button"
              className="grid size-7 shrink-0 place-items-center rounded-md hover:bg-mist"
              aria-label="Dismiss notification"
              onClick={() => dismiss(toast.id)}
            >
              <X className="size-3.5" aria-hidden />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const push = useContext(ToastContext);
  if (!push) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return push;
}
