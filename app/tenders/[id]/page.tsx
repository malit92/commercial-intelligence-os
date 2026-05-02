import { notFound } from "next/navigation";
import Link from "next/link";
import { getTenderById, getBriefByTenderId, tenders } from "@/lib/data";
import ScoreMatrix from "@/components/ScoreMatrix";
import RiskPanel from "@/components/RiskPanel";
import WinThemesPanel from "@/components/WinThemesPanel";
import EvidencePanel from "@/components/EvidencePanel";
import SourceTypeBadge from "@/components/SourceTypeBadge";
import ApprovalGateBadge from "@/components/ApprovalGateBadge";
import Button from "@/components/Button";
import Card, { CardLabel } from "@/components/Card";
import CoverageRadar from "@/components/CoverageRadar";

export function generateStaticParams() {
  return tenders.map((t) => ({ id: t.id }));
}

interface Props {
  params: { id: string };
}

export default function TenderDetailPage({ params }: Props) {
  const tender = getTenderById(params.id);
  if (!tender) notFound();

  const brief = getBriefByTenderId(tender.id);

  return (
    <div className="space-y-8 md:space-y-10">
      <div>
        <Link
          href="/tenders"
          className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
        >
          ← Back to Tender Intelligence
        </Link>
      </div>

      <header className="space-y-3">
        <div className="flex items-center gap-2 flex-wrap">
          <SourceTypeBadge kind={tender.signalType} />
          <SourceTypeBadge kind={tender.sourceType} />
          <ApprovalGateBadge label={tender.approvalStatus} />
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-100 leading-tight break-words">
          {tender.title}
        </h1>
      </header>

      <section
        aria-labelledby="facts-heading"
        className="stagger-grid grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
      >
        <h2 id="facts-heading" className="sr-only">Key facts</h2>
        <Field label="Client / Operator" value={tender.client} />
        <Field label="Geography" value={tender.geography} />
        <Field label="Service Line" value={tender.serviceLine} />
        <Field label="Contract Type" value={tender.contractType} />
        <Field label="Winner" value={tender.winner ?? "Pre-tender / N/A"} />
        <Field label="Known Bidders" value={tender.knownBidders.join(", ")} />
        <Field label="Contract Value" value={tender.contractValue} />
        <Field label="Strategic Relevance" value={tender.strategicRelevance} />
      </section>

      <section aria-labelledby="scope-heading">
        <h2
          id="scope-heading"
          className="text-[10px] uppercase tracking-widest text-slate-500 mb-2"
        >
          Technical scope
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed">{tender.technicalScope}</p>
      </section>

      <section aria-labelledby="signal-heading">
        <h2
          id="signal-heading"
          className="text-[10px] uppercase tracking-widest text-slate-500 mb-2"
        >
          Commercial signal
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed">{tender.commercialSignal}</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 auto-rows-fr">
        <ScoreMatrix scores={tender.scores} />
        <Card>
          <CardLabel>Recommendation</CardLabel>
          <p className="text-sm text-slate-200 leading-relaxed">{tender.recommendation}</p>
          {brief && (
            <Link
              href={`/briefs/${brief.id}`}
              className="mt-4 inline-flex items-center gap-1 text-sm text-accent-teal hover:text-slate-100 transition-colors"
            >
              Open executive brief →
            </Link>
          )}
        </Card>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 auto-rows-fr">
        <WinThemesPanel themes={tender.winThemes} />
        <RiskPanel risks={tender.risks} />
      </section>

      <section aria-labelledby="coverage-heading">
        <h2 id="coverage-heading" className="sr-only">Schema coverage</h2>
        <CoverageRadar tender={tender} />
      </section>

      <section>
        <EvidencePanel
          sources={[
            `Source type: ${tender.sourceType}`,
            `Evidence status: ${tender.evidenceStatus}`,
          ]}
          primaryUrl={tender.sourceUrl}
          primaryUrlNote={tender.sourceUrlNote}
        />
      </section>

      <section
        aria-labelledby="actions-heading"
        className="flex flex-wrap gap-2 pt-4 border-t border-graphite-800"
      >
        <h2 id="actions-heading" className="sr-only">Actions</h2>
        {brief ? (
          <Button variant="primary" href={`/briefs/${brief.id}`}>
            Open executive brief
          </Button>
        ) : (
          <Button variant="primary" disabled>
            Brief not generated
          </Button>
        )}
        <Button variant="ghost">Save to vault</Button>
        <Button variant="ghost" href="/tenders">
          Compare similar tenders
        </Button>
        <Button variant="ghost" href="/sales-actions">
          Generate sales strategy
        </Button>
      </section>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-graphite-800 bg-graphite-900/30 p-3 min-w-0">
      <div className="text-[10px] uppercase tracking-widest text-slate-500">{label}</div>
      <div className="mt-1 text-sm text-slate-200 break-words">{value}</div>
    </div>
  );
}
