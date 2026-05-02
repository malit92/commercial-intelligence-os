import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Illustration = "search" | "no-data" | "no-briefs" | "off-map";

interface Props {
  illustration?: Illustration;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

const SVG_PROPS = {
  width: "96",
  height: "96",
  viewBox: "0 0 96 96",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": true,
} as const;

function SearchIllustration() {
  return (
    <svg {...SVG_PROPS}>
      <circle cx="40" cy="40" r="22" stroke="currentColor" strokeWidth="1.5" />
      <line x1="56" y1="56" x2="76" y2="76" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="32" y1="40" x2="48" y2="40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <line x1="36" y1="46" x2="44" y2="46" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
    </svg>
  );
}

function NoDataIllustration() {
  return (
    <svg {...SVG_PROPS}>
      <rect x="20" y="22" width="56" height="52" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <line x1="20" y1="36" x2="76" y2="36" stroke="currentColor" strokeWidth="1.5" />
      <line x1="32" y1="48" x2="64" y2="48" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <line x1="32" y1="56" x2="56" y2="56" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
      <line x1="32" y1="64" x2="60" y2="64" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.2" />
      <circle cx="28" cy="29" r="1.5" fill="currentColor" opacity="0.6" />
      <circle cx="34" cy="29" r="1.5" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

function NoBriefsIllustration() {
  return (
    <svg {...SVG_PROPS}>
      <path
        d="M28 18h32a4 4 0 0 1 4 4v52a4 4 0 0 1-4 4H28a4 4 0 0 1-4-4V22a4 4 0 0 1 4-4z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <line x1="32" y1="32" x2="56" y2="32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <line x1="32" y1="42" x2="56" y2="42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <line x1="32" y1="52" x2="48" y2="52" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
      <circle cx="64" cy="64" r="12" stroke="currentColor" strokeWidth="1.5" />
      <line x1="59" y1="64" x2="69" y2="64" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="64" y1="59" x2="64" y2="69" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function OffMapIllustration() {
  return (
    <svg {...SVG_PROPS}>
      <path
        d="M16 28l16-6 16 6 16-6 16 6v44l-16 6-16-6-16 6-16-6V28z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1="32" y1="22" x2="32" y2="68" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <line x1="48" y1="28" x2="48" y2="74" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <line x1="64" y1="22" x2="64" y2="68" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <circle cx="56" cy="50" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="56" cy="50" r="1.5" fill="currentColor" />
    </svg>
  );
}

const map: Record<Illustration, () => JSX.Element> = {
  search: SearchIllustration,
  "no-data": NoDataIllustration,
  "no-briefs": NoBriefsIllustration,
  "off-map": OffMapIllustration,
};

export default function EmptyState({
  illustration = "no-data",
  title,
  description,
  action,
  className,
}: Props) {
  const Illustration = map[illustration];
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "rounded-lg border border-dashed border-graphite-700 bg-graphite-900/30",
        "px-6 py-10 text-center flex flex-col items-center gap-4",
        className
      )}
    >
      <div className="text-slate-600">
        <Illustration />
      </div>
      <div className="space-y-1.5 max-w-md">
        <p className="text-slate-200 font-medium">{title}</p>
        {description && (
          <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
        )}
      </div>
      {action && <div className="pt-1">{action}</div>}
    </div>
  );
}
