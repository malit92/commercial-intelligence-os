import { competitors } from "@/lib/data";
import CompetitorRadar from "@/components/CompetitorRadar";

export default function CompetitorsPage() {
  return (
    <div className="space-y-8 md:space-y-10">
      <header>
        <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">
          Module · Competitor Radar
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-100">
          Competitor Intelligence
        </h1>
        <p className="mt-2 text-slate-400 max-w-3xl text-sm leading-relaxed">
          Big-3 service company positioning built from public award patterns. Each competitor card
          consolidates won examples, lost examples, procurement-side signals, service lines, and
          inferred strength/weakness signals.
        </p>
      </header>

      <div className="stagger-grid grid grid-cols-1 gap-6">
        {competitors.map((c) => (
          <CompetitorRadar key={c.id} competitor={c} />
        ))}
      </div>

      <section className="rounded-lg border border-graphite-800 bg-navy-900/40 p-5">
        <h2 className="text-sm font-semibold text-slate-200 mb-2">How this is built</h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          Each competitor profile aggregates public award/EOI signals indexed in the Tender
          Intelligence module. Strength/weakness signals are pattern-extraction over those signals,
          not predictions. Sample sizes are small; treat patterns as preliminary baselines.
        </p>
      </section>
    </div>
  );
}
