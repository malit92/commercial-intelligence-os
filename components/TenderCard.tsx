import Link from "next/link";
import type { Tender } from "@/lib/types";
import SourceTypeBadge from "./SourceTypeBadge";
import { cn } from "@/lib/cn";

interface Props {
  tender: Tender;
}

export default function TenderCard({ tender }: Props) {
  const relevanceColor =
    tender.strategicRelevance === "high"
      ? "text-accent-teal"
      : tender.strategicRelevance === "medium"
      ? "text-accent-amber"
      : "text-slate-400";

  return (
    <Link
      href={`/tenders/${tender.id}`}
      className={cn(
        "group flex h-full flex-col rounded-lg border border-graphite-700 bg-graphite-900/60 p-5",
        "transition-colors motion-safe:transition-all motion-safe:hover:-translate-y-0.5",
        "hover:border-accent-teal/60 hover:bg-graphite-800/60"
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-semibold text-slate-100 tracking-tight leading-tight break-words">
          {tender.title}
        </h3>
        <span className="shrink-0">
          <SourceTypeBadge kind={tender.signalType} />
        </span>
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm mb-4">
        <div className="min-w-0">
          <dt className="text-[10px] uppercase tracking-widest text-slate-500">Client</dt>
          <dd className="text-slate-300 truncate" title={tender.client}>
            {tender.client}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[10px] uppercase tracking-widest text-slate-500">Geography</dt>
          <dd className="text-slate-300 truncate" title={tender.geography}>
            {tender.geography}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[10px] uppercase tracking-widest text-slate-500">Service Line</dt>
          <dd className="text-slate-300 truncate" title={tender.serviceLine}>
            {tender.serviceLine}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[10px] uppercase tracking-widest text-slate-500">Winner</dt>
          <dd className="text-slate-300 truncate">{tender.winner ?? "Pre-tender / N/A"}</dd>
        </div>
      </dl>

      <div className="mt-auto flex items-center justify-between text-xs">
        <span className="text-slate-500">
          Relevance: <span className={relevanceColor}>{tender.strategicRelevance}</span>
        </span>
        <span className="text-slate-400 transition-colors group-hover:text-accent-teal">
          View detail →
        </span>
      </div>
    </Link>
  );
}
