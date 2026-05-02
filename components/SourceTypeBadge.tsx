import type { SignalType, SourceType } from "@/lib/types";

const labels: Record<string, { text: string; color: string }> = {
  "past-won-with-competitor-signal": { text: "Past Won + Competitor", color: "text-accent-teal border-accent-teal/40 bg-accent-teal/10" },
  "past-won-integrated": { text: "Past Won — Integrated", color: "text-accent-teal border-accent-teal/40 bg-accent-teal/10" },
  "award-intelligence-mega": { text: "Award Intelligence", color: "text-accent-blue border-accent-blue/40 bg-accent-blue/10" },
  "eoi-pre-tender": { text: "EOI / Pre-Tender", color: "text-accent-amber border-accent-amber/40 bg-accent-amber/10" },
  "past-lost-competitor-comparison": { text: "Past Lost / Competitor", color: "text-accent-red border-accent-red/40 bg-accent-red/10" },
  "award-intelligence": { text: "Award Intel", color: "text-accent-blue border-accent-blue/40 bg-accent-blue/10" },
  "press-release-confirmed": { text: "Press-Release Confirmed", color: "text-slate-300 border-slate-600 bg-slate-700/30" },
  "eoi": { text: "EOI", color: "text-accent-amber border-accent-amber/40 bg-accent-amber/10" },
  "historical-tender-pack": { text: "Historical Tender Pack", color: "text-accent-red border-accent-red/40 bg-accent-red/10" },
};

interface Props {
  kind: SignalType | SourceType | string;
}

export default function SourceTypeBadge({ kind }: Props) {
  const def = labels[kind] || { text: kind, color: "text-slate-300 border-slate-600 bg-slate-700/30" };
  return (
    <span className={`inline-block text-[10px] uppercase tracking-widest px-2 py-1 rounded border ${def.color}`}>
      {def.text}
    </span>
  );
}
