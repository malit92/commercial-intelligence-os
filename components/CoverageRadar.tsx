import type { Tender } from "@/lib/types";
import Card, { CardLabel } from "./Card";

const AXES = [
  { key: "identity", label: "Identity" },
  { key: "scope", label: "Scope" },
  { key: "commercial", label: "Commercial" },
  { key: "evaluation", label: "Evaluation" },
  { key: "competitive", label: "Competitive" },
  { key: "strategic", label: "Strategic" },
] as const;

type AxisKey = (typeof AXES)[number]["key"];
type Coverage = Record<AxisKey, number>;

export function computeCoverage(t: Tender): Coverage {
  const undisclosed = (s: string) =>
    /not disclosed|not specified|not available|requires/i.test(s);

  const identity =
    (t.client ? 0.4 : 0) +
    (t.geography && t.geography.length > 3 ? 0.3 : 0) +
    (t.title && t.title.length > 10 ? 0.3 : 0);

  const scope =
    (t.serviceLine ? 0.3 : 0) +
    (t.technicalScope.length > 100 ? 0.5 : t.technicalScope.length > 0 ? 0.25 : 0) +
    (t.contractType ? 0.2 : 0);

  const commercial =
    (undisclosed(t.contractValue) ? 0.2 : t.contractValue ? 0.6 : 0) +
    (t.commercialSignal.length > 50 ? 0.4 : 0.1);

  const evaluation =
    (t.knownBidders.length >= 3 ? 0.5 : t.knownBidders.length >= 2 ? 0.3 : 0.1) +
    (t.scores.strategicFit > 0 ? 0.5 : 0);

  const competitive =
    (t.winner ? 0.6 : 0) +
    (t.knownBidders.length >= 2 && t.winner ? 0.4 : t.knownBidders.length >= 1 ? 0.2 : 0);

  const strategic =
    (t.strategicRelevance === "high" ? 0.4 : t.strategicRelevance === "medium" ? 0.25 : 0.1) +
    (t.winThemes.length >= 3 ? 0.4 : t.winThemes.length >= 1 ? 0.2 : 0) +
    (t.recommendation.length > 30 ? 0.2 : 0);

  // clamp 0..1
  const clamp = (n: number) => Math.max(0, Math.min(1, n));
  return {
    identity: clamp(identity),
    scope: clamp(scope),
    commercial: clamp(commercial),
    evaluation: clamp(evaluation),
    competitive: clamp(competitive),
    strategic: clamp(strategic),
  };
}

interface Props {
  tender: Tender;
}

const SIZE = 240;
const CENTER = SIZE / 2;
const MAX_RADIUS = 88;
const RINGS = [0.25, 0.5, 0.75, 1];

function pointFor(axisIndex: number, value: number, radius = MAX_RADIUS) {
  // Start from top (-Math.PI / 2) and go clockwise. 6 axes → step = 2π/6.
  const angle = -Math.PI / 2 + (axisIndex * 2 * Math.PI) / AXES.length;
  const r = radius * value;
  return {
    x: CENTER + r * Math.cos(angle),
    y: CENTER + r * Math.sin(angle),
  };
}

export default function CoverageRadar({ tender }: Props) {
  const coverage = computeCoverage(tender);
  const polygon = AXES.map((a, i) => pointFor(i, coverage[a.key]))
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");

  const total =
    AXES.reduce((sum, a) => sum + coverage[a.key], 0) / AXES.length;
  const totalPct = Math.round(total * 100);

  return (
    <Card>
      <div className="flex items-start justify-between gap-3 mb-3">
        <CardLabel>Schema Coverage (public-source)</CardLabel>
        <span
          className="font-mono text-xs text-slate-300 tabular-nums"
          aria-label={`Total coverage ${totalPct} percent`}
        >
          {totalPct}%
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-5">
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          role="img"
          aria-label="Schema field coverage radar chart"
          className="shrink-0"
        >
          {/* Concentric rings */}
          {RINGS.map((r, i) => (
            <polygon
              key={i}
              points={AXES.map((_, axisI) => {
                const p = pointFor(axisI, r);
                return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
              }).join(" ")}
              fill="none"
              stroke="rgba(148, 163, 184, 0.12)"
              strokeWidth={i === RINGS.length - 1 ? "1" : "0.6"}
            />
          ))}

          {/* Axes */}
          {AXES.map((_, i) => {
            const end = pointFor(i, 1);
            return (
              <line
                key={i}
                x1={CENTER}
                y1={CENTER}
                x2={end.x}
                y2={end.y}
                stroke="rgba(148, 163, 184, 0.12)"
                strokeWidth="0.6"
              />
            );
          })}

          {/* Coverage polygon */}
          <polygon
            points={polygon}
            fill="rgba(20, 184, 166, 0.15)"
            stroke="#14b8a6"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Vertices */}
          {AXES.map((a, i) => {
            const p = pointFor(i, coverage[a.key]);
            return (
              <circle
                key={a.key}
                cx={p.x}
                cy={p.y}
                r="3"
                fill="#14b8a6"
                stroke="#050d1f"
                strokeWidth="1.5"
              />
            );
          })}

          {/* Axis labels */}
          {AXES.map((a, i) => {
            const p = pointFor(i, 1, MAX_RADIUS + 18);
            return (
              <text
                key={a.key}
                x={p.x}
                y={p.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="10"
                fontFamily="ui-sans-serif, system-ui"
                fill="#94a3b8"
                className="uppercase tracking-widest"
                style={{ letterSpacing: "0.1em" }}
              >
                {a.label}
              </text>
            );
          })}
        </svg>

        <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-6 gap-y-1.5 text-sm w-full md:w-auto">
          {AXES.map((a) => {
            const pct = Math.round(coverage[a.key] * 100);
            return (
              <li
                key={a.key}
                className="flex items-center justify-between gap-3 min-w-0"
              >
                <span className="text-slate-400 truncate">{a.label}</span>
                <span className="font-mono text-xs text-slate-300 tabular-nums">
                  {pct}%
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        Coverage is computed heuristically per axis from extracted fields. Public-source documents
        rarely reach 100% — gaps signal what an internal RFP / live tender would add.
      </p>
    </Card>
  );
}
