import { Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function SampleDataNotice({
  title = "Sample data",
  message = "Figures shown below are illustrative sample data only and do not represent verified alerts, live rescue assignments, or real facility capacities.",
  className,
}: {
  title?: string;
  message?: string;
  className?: string;
}) {
  return (
    <aside
      aria-label="Sample data notice"
      className={cn(
        "flex flex-col gap-2 rounded-xl border border-amber/35 bg-amber-soft/55 px-4 py-3 text-sm text-navy sm:flex-row sm:items-center sm:gap-3",
        className,
      )}
    >
      <div className="flex shrink-0 items-center gap-2">
        <Info className="size-4 text-amber-deep" aria-hidden />
        <Badge tone="amber" className="text-xs">
          {title}
        </Badge>
      </div>
      <p className="text-sm leading-relaxed text-ink">{message}</p>
    </aside>
  );
}
