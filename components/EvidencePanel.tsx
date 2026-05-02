import Card, { CardLabel } from "./Card";

interface Props {
  sources: string[];
  primaryUrl?: string;
  primaryUrlNote?: string;
}

export default function EvidencePanel({ sources, primaryUrl, primaryUrlNote }: Props) {
  return (
    <Card>
      <CardLabel>Source Evidence (public-source demo)</CardLabel>
      {primaryUrl && (
        <div className="mb-3 pb-3 border-b border-graphite-700">
          <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-1">
            Primary URL
          </div>
          {primaryUrl.startsWith("http") ? (
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-accent-blue hover:text-accent-teal break-all transition-colors"
            >
              {primaryUrl}
            </a>
          ) : (
            <span className="text-sm text-slate-400 italic break-words">{primaryUrl}</span>
          )}
          {primaryUrlNote && (
            <p className="mt-1 text-xs text-slate-500 break-words">{primaryUrlNote}</p>
          )}
        </div>
      )}
      <ul className="space-y-1.5 text-sm">
        {sources.map((s, i) => (
          <li key={i} className="text-slate-400 flex gap-2">
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="break-words">{s}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
