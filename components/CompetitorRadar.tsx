import type { Competitor } from "@/lib/types";
import Link from "next/link";
import Card from "./Card";

interface Props {
  competitor: Competitor;
}

function ExampleList({
  examples,
  emptyText,
  toneClass,
}: {
  examples: { tenderId: string; summary: string }[];
  emptyText: string;
  toneClass: string;
}) {
  if (examples.length === 0) {
    return <li className="text-slate-500 text-sm italic">{emptyText}</li>;
  }
  return (
    <>
      {examples.map((ex, i) => (
        <li key={i}>
          <Link
            href={`/tenders/${ex.tenderId}`}
            className={`${toneClass} hover:text-slate-100 transition-colors break-words`}
          >
            ▸ {ex.summary}
          </Link>
        </li>
      ))}
    </>
  );
}

export default function CompetitorRadar({ competitor }: Props) {
  return (
    <Card padding="lg">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-100">{competitor.name}</h3>
        <p className="text-xs text-slate-500 mt-1">
          {competitor.publicSourceSignals} public-source signal
          {competitor.publicSourceSignals === 1 ? "" : "s"} indexed
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">
            Won examples
          </div>
          <ul className="space-y-1.5 text-sm">
            <ExampleList
              examples={competitor.wonExamples}
              emptyText="None in current dataset"
              toneClass="text-accent-teal"
            />
          </ul>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">
            Lost / competitor-won
          </div>
          <ul className="space-y-1.5 text-sm">
            <ExampleList
              examples={competitor.lostExamples}
              emptyText="None in current dataset"
              toneClass="text-accent-red"
            />
          </ul>
        </div>
      </div>

      {competitor.procurementSideSignals && competitor.procurementSideSignals.length > 0 && (
        <div className="mb-4">
          <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">
            Procurement-side signals (inverted intel)
          </div>
          <ul className="space-y-1.5 text-sm">
            <ExampleList
              examples={competitor.procurementSideSignals}
              emptyText="None"
              toneClass="text-accent-amber"
            />
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">
            Strength signals
          </div>
          <ul className="space-y-1 text-sm">
            {competitor.strengthSignals.map((s, i) => (
              <li key={i} className="text-slate-300 flex gap-2">
                <span aria-hidden="true" className="text-accent-teal">+</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">
            Weakness / unknowns
          </div>
          <ul className="space-y-1 text-sm">
            {competitor.weaknessSignals.map((s, i) => (
              <li key={i} className="text-slate-400 flex gap-2">
                <span aria-hidden="true" className="text-accent-red">−</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {competitor.serviceLines.slice(0, 6).map((sl, i) => (
          <span
            key={i}
            className="text-[10px] uppercase tracking-widest px-2 py-1 rounded border border-graphite-700 bg-graphite-800/60 text-slate-400"
          >
            {sl}
          </span>
        ))}
      </div>

      <p className="mt-4 pt-3 border-t border-graphite-700 text-xs text-slate-500 italic">
        {competitor.evidenceNote}
      </p>
    </Card>
  );
}
