import { notFound } from "next/navigation";
import Link from "next/link";
import { briefs, getTenderById } from "@/lib/data";
import EvidencePanel from "@/components/EvidencePanel";
import ApprovalGateBadge from "@/components/ApprovalGateBadge";
import Card, { CardLabel } from "@/components/Card";
import ApprovalActions from "@/components/ApprovalActions";

export function generateStaticParams() {
  return briefs.map((b) => ({ id: b.id }));
}

interface Props {
  params: { id: string };
}

export default function BriefPage({ params }: Props) {
  const brief = briefs.find((b) => b.id === params.id);
  if (!brief) notFound();

  const tender = getTenderById(brief.tenderId);

  return (
    <div className="space-y-8 md:space-y-10">
      <div>
        {tender && (
          <Link
            href={`/tenders/${tender.id}`}
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
          >
            ← Back to tender detail
          </Link>
        )}
      </div>

      <header className="border-b border-graphite-700 pb-6">
        <div className="flex items-center gap-2 flex-wrap mb-3">
          <span className="text-[10px] uppercase tracking-widest text-accent-blue border border-accent-blue/40 bg-accent-blue/10 rounded px-2 py-0.5">
            Executive Brief
          </span>
          <ApprovalGateBadge label={brief.humanApprovalGate} />
          <span className="text-[10px] text-slate-500">
            Generated{" "}
            <time dateTime={brief.generatedDate}>{brief.generatedDate}</time>
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-100 leading-tight">
          {brief.subject}
        </h1>
      </header>

      <section className="rounded-lg border border-accent-blue/40 bg-accent-blue/5 p-5">
        <div className="text-[10px] uppercase tracking-widest text-accent-blue mb-2">
          Decision required
        </div>
        <p className="text-slate-100 font-medium">{brief.decisionRequired}</p>
      </section>

      <section aria-labelledby="tldr-heading">
        <h2
          id="tldr-heading"
          className="text-[10px] uppercase tracking-widest text-slate-500 mb-2"
        >
          TL;DR
        </h2>
        <p className="text-base text-slate-200 leading-relaxed">{brief.tldr}</p>
      </section>

      <section aria-labelledby="facts-heading">
        <h2
          id="facts-heading"
          className="text-[10px] uppercase tracking-widest text-slate-500 mb-3"
        >
          Key facts
        </h2>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-sm">
          <Row label="What" value={brief.keyFacts.what} />
          <Row label="Who" value={brief.keyFacts.who} />
          <Row label="Where" value={brief.keyFacts.where} />
          <Row label="When" value={brief.keyFacts.when} />
          <Row label="How much" value={brief.keyFacts.howMuch} />
        </dl>
      </section>

      <section aria-labelledby="signal-heading">
        <h2
          id="signal-heading"
          className="text-[10px] uppercase tracking-widest text-slate-500 mb-2"
        >
          Strategic signal
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed">{brief.strategicSignal}</p>
      </section>

      <section aria-labelledby="implication-heading">
        <h2
          id="implication-heading"
          className="text-[10px] uppercase tracking-widest text-slate-500 mb-2"
        >
          Commercial implication
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed">{brief.commercialImplication}</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 auto-rows-fr">
        <Card>
          <CardLabel>Risks (ranked)</CardLabel>
          <ol className="space-y-2 text-sm">
            {brief.risks.map((r, i) => (
              <li key={i} className="flex gap-3 text-slate-300">
                <span className="font-mono text-accent-amber w-5 shrink-0 tabular-nums">
                  {i + 1}.
                </span>
                <span className="leading-relaxed">{r}</span>
              </li>
            ))}
          </ol>
        </Card>
        <Card>
          <CardLabel>Win themes</CardLabel>
          <ul className="space-y-2 text-sm">
            {brief.winThemes.map((t, i) => (
              <li key={i} className="flex gap-3 text-slate-300">
                <span aria-hidden="true" className="text-accent-teal">▸</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="rounded-lg border border-accent-teal/40 bg-accent-teal/5 p-5">
        <div className="text-[10px] uppercase tracking-widest text-accent-teal mb-2">
          Recommended action
        </div>
        <p className="text-slate-100">{brief.recommendedAction}</p>
      </section>

      <section>
        <EvidencePanel sources={brief.sourceEvidence} />
      </section>

      <section
        aria-labelledby="approval-heading"
        className="pt-4 border-t border-graphite-800 space-y-4"
      >
        <h2 id="approval-heading" className="text-sm font-semibold text-slate-200">
          Approval
        </h2>
        <ApprovalActions briefId={brief.id} />
      </section>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:gap-3 py-1.5">
      <dt className="text-slate-500 sm:w-24 shrink-0">{label}</dt>
      <dd className="text-slate-200 break-words">{value}</dd>
    </div>
  );
}
