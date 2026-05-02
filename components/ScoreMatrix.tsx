import type { Scores } from "@/lib/types";
import Card, { CardLabel } from "./Card";

interface Props {
  scores: Scores;
}

const labels: Record<keyof Scores, string> = {
  strategicFit: "Strategic Fit",
  technicalFit: "Technical Fit",
  commercialFit: "Commercial Fit",
  winProbability: "Win Probability",
};

function colorFor(value: number): string {
  if (value >= 4) return "bg-accent-teal";
  if (value === 3) return "bg-accent-blue";
  if (value > 0) return "bg-accent-amber";
  return "bg-graphite-700";
}

function Bar({ value }: { value: number }) {
  const cells = [];
  for (let i = 1; i <= 5; i++) {
    cells.push(
      <span
        key={i}
        aria-hidden="true"
        className={`inline-block w-5 sm:w-6 h-2 rounded-sm ${
          i <= value ? colorFor(value) : "bg-graphite-700"
        }`}
      />
    );
  }
  return <span className="inline-flex gap-1">{cells}</span>;
}

export default function ScoreMatrix({ scores }: Props) {
  return (
    <Card>
      <CardLabel>Decision Engine — Prototype Logic</CardLabel>
      <ul className="space-y-3" role="list">
        {(Object.keys(labels) as (keyof Scores)[]).map((k) => (
          <li
            key={k}
            className="flex items-center justify-between gap-3 text-sm"
          >
            <span className="text-slate-300 min-w-0 truncate">{labels[k]}</span>
            <span className="flex items-center gap-3 shrink-0">
              <Bar value={scores[k]} />
              <span
                className="font-mono text-slate-100 w-10 text-right tabular-nums"
                aria-label={`${labels[k]}: ${scores[k]} out of 5`}
              >
                {scores[k]}/5
              </span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-slate-500">
        Scores are prototype heuristics. Not predictive accuracy. Always require human approval before
        bid commitment.
      </p>
    </Card>
  );
}
