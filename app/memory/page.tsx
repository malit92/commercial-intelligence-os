import Link from "next/link";
import { patterns, getTenderById } from "@/lib/data";
import { cn } from "@/lib/cn";

type Accent = "teal" | "red" | "amber" | "blue";

const accentBorderMap: Record<Accent, string> = {
  teal: "border-accent-teal/40",
  red: "border-accent-red/40",
  amber: "border-accent-amber/40",
  blue: "border-accent-blue/40",
};

interface BucketRow {
  id: string;
  label: string;
  sub: string;
}

function Bucket({
  title,
  accent,
  rows,
}: {
  title: string;
  accent: Accent;
  rows: BucketRow[];
}) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-graphite-900/60 p-5 h-full",
        accentBorderMap[accent]
      )}
    >
      <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-3">{title}</div>
      <ul className="space-y-2">
        {rows.length === 0 && <li className="text-slate-500 text-sm italic">None yet</li>}
        {rows.map((r) => (
          <li key={r.id}>
            <Link
              href={`/tenders/${r.id}`}
              className="block hover:bg-graphite-800/40 rounded p-2 -m-2 transition-colors"
            >
              <div className="text-sm text-slate-200 break-words">{r.label}</div>
              <div className="text-xs text-slate-500 mt-0.5 break-words">{r.sub}</div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function MemoryPage() {
  const wonRows: BucketRow[] = patterns.wonExamples.map((e) => {
    const t = getTenderById(e.tenderId);
    return {
      id: e.tenderId,
      label: e.category,
      sub: `${e.winner} — ${t?.title ?? e.tenderId}`,
    };
  });

  const lostRows: BucketRow[] = patterns.lostOrCompetitorWonExamples.map((e) => {
    const t = getTenderById(e.tenderId);
    return {
      id: e.tenderId,
      label: e.category,
      sub: `Won: ${e.winner} · Lost: ${e.lostBy.join(", ")} · ${t?.title ?? e.tenderId}`,
    };
  });

  const eoiRows: BucketRow[] = patterns.eoiOrPreTenderExamples.map((e) => {
    const t = getTenderById(e.tenderId);
    return { id: e.tenderId, label: e.category, sub: t?.title ?? e.tenderId };
  });

  const awardRows: BucketRow[] = patterns.awardIntelligenceExamples.map((e) => {
    const t = getTenderById(e.tenderId);
    return { id: e.tenderId, label: e.category, sub: t?.title ?? e.tenderId };
  });

  return (
    <div className="space-y-8 md:space-y-10">
      <header>
        <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">
          Module · Win/Loss Memory
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-100">
          Win/Loss Memory
        </h1>
        <p className="mt-2 text-slate-400 max-w-3xl text-sm leading-relaxed">
          Persistent corp memory of past wins, losses, EOIs, and pattern-extracted insights. Updates
          on every ingest. Patterns are heuristic baselines, not predictions.
        </p>
      </header>

      <section
        aria-labelledby="buckets-heading"
        className="stagger-grid grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 auto-rows-fr"
      >
        <h2 id="buckets-heading" className="sr-only">
          Memory buckets
        </h2>
        <Bucket title="Past Won Examples" accent="teal" rows={wonRows} />
        <Bucket title="Past Lost / Competitor Won" accent="red" rows={lostRows} />
        <Bucket title="EOI / Pre-tender" accent="amber" rows={eoiRows} />
        <Bucket title="Award Intelligence" accent="blue" rows={awardRows} />
      </section>

      <section aria-labelledby="patterns-heading">
        <h2
          id="patterns-heading"
          className="text-[10px] uppercase tracking-widest text-slate-500 mb-3"
        >
          Patterns detected
        </h2>
        <div className="stagger-grid space-y-3">
          {patterns.patternsDetected.map((p) => (
            <article
              key={p.id}
              className="rounded-lg border border-graphite-700 bg-graphite-900/60 p-5"
            >
              <h3 className="font-semibold text-slate-100 break-words">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">{p.summary}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.evidence.map((tid) => (
                  <Link
                    key={tid}
                    href={`/tenders/${tid}`}
                    className={cn(
                      "text-[10px] uppercase tracking-widest px-2 py-1 rounded",
                      "border border-graphite-700 bg-graphite-800/60 text-slate-400",
                      "hover:text-accent-teal hover:border-accent-teal/40 transition-colors"
                    )}
                  >
                    {tid}
                  </Link>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Transferability: <span className="text-slate-300">{p.transferability}</span>
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
