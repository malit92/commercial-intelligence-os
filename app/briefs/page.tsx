import Link from "next/link";
import { briefs, getTenderById } from "@/lib/data";
import ApprovalGateBadge from "@/components/ApprovalGateBadge";
import EmptyState from "@/components/EmptyState";

export default function BriefsIndexPage() {
  return (
    <div className="space-y-8 md:space-y-10">
      <header>
        <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">
          Module · Executive Briefs
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-100">
          Executive Briefs
        </h1>
        <p className="mt-2 text-slate-400 max-w-3xl text-sm leading-relaxed">
          Decision-required briefs generated from indexed tender sources. Each brief follows the
          standard format: decision · TL;DR · key facts · risks · win themes · recommendation.
        </p>
      </header>

      {briefs.length === 0 ? (
        <EmptyState
          illustration="no-briefs"
          title="No executive briefs yet"
          description="Briefs are generated when a tender source is approved through the ingest pipeline."
          action={
            <Link
              href="/tenders"
              className="text-sm text-accent-teal hover:text-slate-100 transition-colors"
            >
              View tender intelligence →
            </Link>
          }
        />
      ) : (
        <div className="stagger-grid grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-fr">
          {briefs.map((b) => {
            const tender = getTenderById(b.tenderId);
            return (
              <Link
                key={b.id}
                href={`/briefs/${b.id}`}
                className="group flex h-full flex-col rounded-lg border border-graphite-700 bg-graphite-900/60 p-5 transition-colors motion-safe:transition-all motion-safe:hover:-translate-y-0.5 hover:border-accent-blue/60 hover:bg-graphite-800/60"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="text-[10px] uppercase tracking-widest text-accent-blue border border-accent-blue/40 bg-accent-blue/10 rounded px-2 py-0.5">
                    Brief
                  </span>
                  <time
                    className="text-[10px] text-slate-500 tabular-nums"
                    dateTime={b.generatedDate}
                  >
                    {b.generatedDate}
                  </time>
                </div>
                <h2 className="font-semibold text-slate-100 leading-tight break-words">
                  {b.subject}
                </h2>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed flex-grow line-clamp-3">
                  {b.tldr}
                </p>
                <div className="mt-4 pt-3 border-t border-graphite-800 flex items-center justify-between gap-3 flex-wrap">
                  <ApprovalGateBadge label="Awaiting review" />
                  {tender && (
                    <span className="text-xs text-slate-500 truncate max-w-[55%]">
                      {tender.client}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
