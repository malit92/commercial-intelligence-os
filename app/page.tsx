import KpiTile from "@/components/KpiTile";
import DashboardCard from "@/components/DashboardCard";
import { kpis, dataSource } from "@/lib/data";

export default function DashboardPage() {
  return (
    <div className="space-y-8 md:space-y-10 lg:space-y-12">
      <header>
        <div className="flex items-center gap-3 mb-3 flex-wrap">
          <span className="text-[10px] uppercase tracking-widest text-accent-teal border border-accent-teal/40 bg-accent-teal/10 rounded px-2 py-0.5">
            Prototype · v0.1
          </span>
          <span className="text-[10px] uppercase tracking-widest text-slate-500">
            Energy Services · Commercial Intelligence
          </span>
          <span
            className={
              dataSource.source === "vault"
                ? "text-[10px] uppercase tracking-widest text-accent-teal border border-accent-teal/40 bg-accent-teal/10 rounded px-2 py-0.5"
                : "text-[10px] uppercase tracking-widest text-slate-500 border border-graphite-700 bg-graphite-800/40 rounded px-2 py-0.5"
            }
            title={`Data source: ${dataSource.vaultDir}`}
          >
            {dataSource.source === "vault"
              ? `Live vault · ${dataSource.count} ingested`
              : "Demo fixtures · vault empty"}
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-100">
          Commercial Intelligence OS
        </h1>
        <p className="mt-3 text-slate-400 max-w-3xl leading-relaxed">
          AI-native system that transforms public tender, award, EOI, and competitor documents in
          energy services into structured commercial intelligence — bid/no-bid logic, win/loss
          memory, competitor positioning, sales actions, and executive briefs.
        </p>
      </header>

      <section aria-labelledby="kpi-heading">
        <h2
          id="kpi-heading"
          className="text-[10px] uppercase tracking-widest text-slate-500 mb-3"
        >
          Active intelligence
        </h2>
        <div className="stagger-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <KpiTile label="Public sources" value={kpis.publicSourcesAnalyzed} hint="analyzed" />
          <KpiTile label="Service lines" value={kpis.serviceLinesMapped} hint="mapped" />
          <KpiTile label="Competitors" value={kpis.competitorsDetected} hint="detected" />
          <KpiTile label="Win/loss signals" value={kpis.winLossSignals} hint="extracted" />
          <KpiTile label="Exec briefs" value={kpis.executiveBriefsGenerated} hint="generated" />
          <KpiTile label="Patterns" value={kpis.patternsDetected} hint="identified" />
        </div>
      </section>

      <section aria-labelledby="modules-heading">
        <h2
          id="modules-heading"
          className="text-[10px] uppercase tracking-widest text-slate-500 mb-3"
        >
          Modules
        </h2>
        <div className="stagger-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
          <DashboardCard
            title="Tender Intelligence"
            description="Public award, RFP, EOI sources structured into client/scope/winner/competitor matrix."
            href="/tenders"
            accent="teal"
          />
          <DashboardCard
            title="Competitor Radar"
            description="Big-3 service company positioning built from public award patterns."
            href="/competitors"
            accent="blue"
          />
          <DashboardCard
            title="Win/Loss Memory"
            description="Persistent corp memory of past wins, losses, and patterns detected."
            href="/memory"
            accent="amber"
          />
          <DashboardCard
            title="Executive Briefs"
            description="Decision-required briefs for tender opportunities — TL;DR, scoring, next steps."
            href="/briefs"
            accent="teal"
          />
          <DashboardCard
            title="Sales Actions"
            description="Generated commercial actions: account briefs, comparisons, win-themes, cross-sell."
            href="/sales-actions"
            accent="blue"
          />
          <DashboardCard
            title="Source Discovery"
            description="Crawler agents over zakupki.gov.ru, TED, operator-specific portals — planned for v2."
            href="/tenders"
            accent="amber"
            comingSoon
          />
        </div>
      </section>

      <section className="rounded-lg border border-graphite-800 bg-navy-900/40 p-5">
        <h2 className="text-sm font-semibold text-slate-200 mb-2">What this prototype proves</h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          One workflow from public source → structured extraction → commercial intelligence →
          executive brief → sales action → memory update. The same pipeline applies to drilling
          intelligence, tender intelligence, and executive decision systems. The current dataset is
          built from public award documents only; no confidential RFP content is used. Future
          versions connect to a multi-agent ingest stack (crawler / parser / scorer / drafter /
          reviewer) with persistent corp memory.
        </p>
      </section>
    </div>
  );
}
