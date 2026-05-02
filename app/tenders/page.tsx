import Link from "next/link";
import { tenders } from "@/lib/data";
import TenderFilter from "@/components/TenderFilter";

export default function TendersPage() {
  return (
    <div className="space-y-8 md:space-y-10">
      <header>
        <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">
          Module · Tender Intelligence
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-100">
          Tender Intelligence Board
        </h1>
        <p className="mt-2 text-slate-400 max-w-3xl text-sm leading-relaxed">
          Public-source tender, award, and EOI signals from energy services. Each card extracts
          client, geography, service line, winner (if known), and signal type. Click a card to drill
          into structured intelligence.
        </p>
      </header>

      <section aria-labelledby="table-heading">
        <h2
          id="table-heading"
          className="text-[10px] uppercase tracking-widest text-slate-500 mb-3"
        >
          Table view
        </h2>
        <div className="overflow-x-auto rounded-lg border border-graphite-800">
          <table className="w-full text-sm border-collapse">
            <caption className="sr-only">
              Public-source energy services tender, award, and EOI signals.
            </caption>
            <thead>
              <tr className="border-b border-graphite-700 text-[10px] uppercase tracking-widest text-slate-500 bg-graphite-900/40">
                <th scope="col" className="text-left py-2.5 px-3">Source</th>
                <th scope="col" className="text-left py-2.5 px-3">Client</th>
                <th scope="col" className="text-left py-2.5 px-3 hidden md:table-cell">Service Line</th>
                <th scope="col" className="text-left py-2.5 px-3 hidden md:table-cell">Region</th>
                <th scope="col" className="text-left py-2.5 px-3">Winner</th>
                <th scope="col" className="text-left py-2.5 px-3 hidden lg:table-cell">Signal Type</th>
                <th scope="col" className="text-right py-2.5 px-3">Score</th>
              </tr>
            </thead>
            <tbody>
              {tenders.map((t) => {
                const total =
                  t.scores.strategicFit +
                  t.scores.technicalFit +
                  t.scores.commercialFit +
                  t.scores.winProbability;
                return (
                  <tr
                    key={t.id}
                    className="border-b border-graphite-800 last:border-0 hover:bg-graphite-900/40 transition-colors"
                  >
                    <td className="py-3 px-3">
                      <Link
                        href={`/tenders/${t.id}`}
                        className="text-slate-100 hover:text-accent-teal transition-colors"
                      >
                        {t.title}
                      </Link>
                    </td>
                    <td className="py-3 px-3 text-slate-300">{t.client}</td>
                    <td className="py-3 px-3 text-slate-300 hidden md:table-cell">{t.serviceLine}</td>
                    <td className="py-3 px-3 text-slate-300 hidden md:table-cell">{t.geography}</td>
                    <td className="py-3 px-3 text-slate-300">{t.winner ?? "—"}</td>
                    <td className="py-3 px-3 text-slate-400 text-xs hidden lg:table-cell">
                      {t.signalType.replace(/-/g, " ")}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-slate-300 tabular-nums">
                      {total}/20
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="card-heading">
        <h2
          id="card-heading"
          className="text-[10px] uppercase tracking-widest text-slate-500 mb-3"
        >
          Card view · search & filter
        </h2>
        <TenderFilter tenders={tenders} />
      </section>
    </div>
  );
}
