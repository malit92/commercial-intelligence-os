import Card, { CardLabel } from "./Card";

interface Props {
  risks: string[];
}

export default function RiskPanel({ risks }: Props) {
  return (
    <Card>
      <CardLabel>Risks (extracted from public source)</CardLabel>
      <ol className="space-y-2 text-sm">
        {risks.map((r, i) => (
          <li key={i} className="flex gap-3 text-slate-300">
            <span className="font-mono text-accent-amber w-5 shrink-0 tabular-nums">
              {i + 1}.
            </span>
            <span className="leading-relaxed">{r}</span>
          </li>
        ))}
      </ol>
    </Card>
  );
}
