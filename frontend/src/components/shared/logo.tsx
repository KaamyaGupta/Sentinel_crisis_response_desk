import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ tone = "navy" }: { tone?: "navy" | "ivory" }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-md",
        tone === "ivory" ? "text-ivory" : "text-navy",
      )}
    >
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden>
        <path
          d="M4 20C8 20 9 8 14 8s6 12 10 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="4" cy="20" r="1.7" fill="currentColor" />
        <circle cx="14" cy="8" r="1.7" fill="#477C78" />
        <circle cx="24" cy="14" r="1.7" fill="currentColor" />
      </svg>
      <span className="font-display text-[15px] font-semibold tracking-tight">Disaster Response</span>
    </Link>
  );
}
