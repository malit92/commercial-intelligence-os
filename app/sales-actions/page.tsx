import Link from "next/link";
import ApprovalGateBadge from "@/components/ApprovalGateBadge";
import Button from "@/components/Button";
import salesActions from "@/data/sales-actions.json";

interface SalesAction {
  id: string;
  title: string;
  description: string;
  targetExample: string;
  cta: string;
  stub: boolean;
  href?: string;
}

export default function SalesActionsPage() {
  const actions = salesActions as SalesAction[];

  return (
    <div className="space-y-8 md:space-y-10">
      <header>
        <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">
          Module · Sales Actions
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-100">
          Generated Commercial Actions
        </h1>
        <p className="mt-2 text-slate-400 max-w-3xl text-sm leading-relaxed">
          Pre-defined action templates that consume tender intelligence + competitor radar +
          win/loss memory and produce concrete artefacts: account briefs, comparisons, win themes,
          executive briefings, cross-sell signals, competitor positioning.
        </p>
      </header>

      <div className="rounded-lg border border-accent-amber/40 bg-accent-amber/5 p-4 flex items-start gap-3">
        <ApprovalGateBadge />
        <p className="text-sm text-slate-300">
          Each action produces a draft that is reviewed by the bid director or sales lead before
          operational use. The prototype demonstrates the action library; outputs in this version
          link to existing pages or are marked as planned.
        </p>
      </div>

      <div
        aria-label="Sales actions"
        className="stagger-grid grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-fr"
      >
        {actions.map((a) => (
          <article
            key={a.id}
            className="rounded-lg border border-graphite-700 bg-graphite-900/60 p-5 flex flex-col"
          >
            <div className="flex items-start gap-2 flex-wrap">
              <h3 className="font-semibold text-slate-100">{a.title}</h3>
              {a.stub && (
                <span className="text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded border border-slate-600 bg-slate-700/30 text-slate-400">
                  Planned
                </span>
              )}
            </div>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed flex-grow">
              {a.description}
            </p>
            <div className="mt-4 flex items-center justify-between gap-3 text-xs">
              <span className="text-slate-500 min-w-0 truncate" title={a.targetExample}>
                Target: <span className="text-slate-300">{a.targetExample}</span>
              </span>
              {a.stub ? (
                <Button variant="ghost" size="sm" disabled>
                  {a.cta}
                </Button>
              ) : (
                <Button variant="secondary" size="sm" href={a.href!}>
                  {a.cta}
                </Button>
              )}
            </div>
          </article>
        ))}
      </div>

      <section className="rounded-lg border border-graphite-800 bg-navy-900/40 p-5">
        <h2 className="text-sm font-semibold text-slate-200 mb-2">Future architecture</h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          Each action is a future agent: <span className="text-slate-300">account-research</span>,
          <span className="text-slate-300"> tender-comparison</span>,
          <span className="text-slate-300"> win-theme-drafter</span>,
          <span className="text-slate-300"> brief-generator</span>,
          <span className="text-slate-300"> cross-sell-scanner</span>,
          <span className="text-slate-300"> competitor-positioner</span> — composing into a
          multi-agent commercial pipeline orchestrated under the same DISA loop (Discover · Ingest ·
          Synthesize · Apply) used in the underlying knowledge vault.
        </p>
        <Link
          href="/"
          className="mt-3 inline-block text-sm text-accent-teal hover:text-slate-100 transition-colors"
        >
          ← Back to dashboard
        </Link>
      </section>
    </div>
  );
}
