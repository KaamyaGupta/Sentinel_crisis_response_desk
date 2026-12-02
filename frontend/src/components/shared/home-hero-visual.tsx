import { CheckCircle2, HeartPulse, House, LifeBuoy, ShieldCheck, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const nodes = [
  { id: "N-01", label: "Citizen report", role: "Intake logged", icon: LifeBuoy, tone: "bg-amber-soft text-amber-deep" },
  { id: "N-02", label: "Command triage", role: "Verified & routed", icon: ShieldCheck, tone: "bg-navy text-ivory" },
  { id: "N-03", label: "Field & medical", role: "Unified dispatch", icon: HeartPulse, tone: "bg-teal-soft text-teal-deep" },
  { id: "N-04", label: "Relief & shelter", role: "Safe reception", icon: House, tone: "bg-mist text-navy" },
];

export function HomeHeroVisual() {
  return (
    <figure
      aria-label="Illustrative diagram of connected citizen reporting, verification, field dispatch, and safe shelter coordination"
      className="surface relative overflow-hidden p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3.5">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-teal" aria-hidden />
          <span className="font-mono text-xs tracking-wide text-navy">
            CIVIC COORDINATION TOPOLOGY
          </span>
        </div>
        <Badge tone="neutral" className="font-mono text-xs normal-case">
          Illustrative diagram
        </Badge>
      </div>

      <div className="relative mt-4 overflow-hidden rounded-xl border border-line bg-ivory p-3 sm:p-4">
        <svg
          viewBox="0 0 520 300"
          className="h-auto w-full select-none"
          role="img"
          aria-labelledby="civic-map-title"
        >
          <title id="civic-map-title">
            Connected emergency network linking neighbourhood reports to triage, responders, medical aid, and shelters
          </title>

          <defs>
            <pattern id="civic-grid" width="26" height="26" patternUnits="userSpaceOnUse">
              <path
                d="M 26 0 L 0 0 0 26"
                fill="none"
                stroke="#DDD9D0"
                strokeWidth="0.6"
                strokeOpacity="0.7"
              />
            </pattern>
          </defs>

          <rect width="520" height="300" fill="url(#civic-grid)" />

          {/* Topographic contour lines */}
          <path
            d="M -20 245 C 95 210, 170 265, 290 215 C 390 172, 445 198, 540 155"
            fill="none"
            stroke="#DDD9D0"
            strokeWidth="1.2"
          />
          <path
            d="M -10 190 C 110 150, 190 210, 305 160 C 395 120, 455 145, 535 100"
            fill="none"
            stroke="#DDD9D0"
            strokeWidth="1.2"
          />
          <path
            d="M 20 72 C 130 40, 230 92, 355 58 C 430 38, 480 55, 535 35"
            fill="none"
            stroke="#DDD9D0"
            strokeWidth="1"
          />

          {/* River / corridor feature */}
          <path
            d="M -10 272 C 115 248, 175 182, 268 176 C 360 170, 425 105, 535 84"
            fill="none"
            stroke="#E4F0EE"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d="M -10 272 C 115 248, 175 182, 268 176 C 360 170, 425 105, 535 84"
            fill="none"
            stroke="#477C78"
            strokeOpacity="0.35"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Coordination routes */}
          <path
            d="M 88 212 Q 165 130 248 138"
            fill="none"
            stroke="#D69B43"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <path
            d="M 248 138 Q 318 82 392 88"
            fill="none"
            stroke="#477C78"
            strokeWidth="2.2"
          />
          <path
            d="M 248 138 Q 325 205 426 208"
            fill="none"
            stroke="#172D46"
            strokeWidth="2"
          />
          <path
            d="M 392 88 Q 430 148 426 208"
            fill="none"
            stroke="#477C78"
            strokeWidth="1.5"
            strokeDasharray="3 4"
          />

          {/* Node 1: Citizen SOS / Report */}
          <g transform="translate(88, 212)">
            <circle r="22" fill="#F6EAD3" opacity="0.85" />
            <circle r="11" fill="#D69B43" />
            <circle r="4.5" fill="#FFFCF8" />
            <rect x="-46" y="26" width="92" height="22" rx="6" fill="#FFFCF8" stroke="#DDD9D0" />
            <text x="0" y="40" textAnchor="middle" fill="#172D46" fontSize="10" fontWeight="600">
              01 · Report
            </text>
          </g>

          {/* Node 2: Command Triage Hub */}
          <g transform="translate(248, 138)">
            <circle r="28" fill="#172D46" opacity="0.1" />
            <circle r="16" fill="#172D46" />
            <circle r="6" fill="#F7F6F2" />
            <rect x="-56" y="-46" width="112" height="22" rx="6" fill="#172D46" />
            <text x="0" y="-32" textAnchor="middle" fill="#F7F6F2" fontSize="10" fontWeight="600">
              02 · Verify &amp; Route
            </text>
          </g>

          {/* Node 3: Field & Medical */}
          <g transform="translate(392, 88)">
            <circle r="20" fill="#E4F0EE" />
            <circle r="11" fill="#477C78" />
            <path d="M -4 0 H 4 M 0 -4 V 4" stroke="#FFFCF8" strokeWidth="2" strokeLinecap="round" />
            <rect x="-54" y="-42" width="108" height="22" rx="6" fill="#FFFCF8" stroke="#DDD9D0" />
            <text x="0" y="-28" textAnchor="middle" fill="#365E5B" fontSize="10" fontWeight="600">
              03 · Medical &amp; SAR
            </text>
          </g>

          {/* Node 4: Shelter & Relief */}
          <g transform="translate(426, 208)">
            <circle r="20" fill="#E8ECEF" />
            <circle r="11" fill="#243B58" />
            <circle r="4.5" fill="#F7F6F2" />
            <rect x="-54" y="26" width="108" height="22" rx="6" fill="#FFFCF8" stroke="#DDD9D0" />
            <text x="0" y="40" textAnchor="middle" fill="#172D46" fontSize="10" fontWeight="600">
              04 · Safe Shelter
            </text>
          </g>

          {/* Scale & Coordinate stamp */}
          <g transform="translate(18, 24)">
            <rect width="128" height="22" rx="5" fill="#FFFCF8" fillOpacity="0.92" stroke="#DDD9D0" />
            <text x="10" y="14.5" fill="#5C6773" fontSize="9.5" fontFamily="monospace">
              SECTOR GRID · A1–D4
            </text>
          </g>
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {nodes.map((node) => {
          const Icon = node.icon;
          return (
            <div
              key={node.id}
              className="rounded-xl border border-line bg-ivory/65 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`grid size-7 place-items-center rounded-md ${node.tone}`}>
                  <Icon className="size-3.5" aria-hidden />
                </span>
                <span className="font-mono text-[11px] text-ink-soft">{node.id}</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-navy">{node.label}</p>
              <p className="text-xs text-ink-soft">{node.role}</p>
            </div>
          );
        })}
      </div>

      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs text-ink-soft">
        <span className="inline-flex items-center gap-1.5">
          <Truck className="size-3.5 text-teal-deep" aria-hidden />
          Shared operational picture across citizens, responders, and command
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-teal-deep">
          <CheckCircle2 className="size-3.5" aria-hidden />5 connected stages
        </span>
      </figcaption>
    </figure>
  );
}
