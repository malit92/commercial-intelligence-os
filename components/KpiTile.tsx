interface Props {
  label: string;
  value: number | string;
  hint?: string;
}

export default function KpiTile({ label, value, hint }: Props) {
  return (
    <div className="rounded-lg border border-graphite-700 bg-graphite-900/60 p-4 min-h-[96px] flex flex-col justify-between">
      <div className="text-[10px] uppercase tracking-widest text-slate-500 leading-tight">
        {label}
      </div>
      <div>
        <div className="font-mono text-2xl text-slate-100 tabular-nums">{value}</div>
        {hint && <div className="mt-0.5 text-xs text-slate-500">{hint}</div>}
      </div>
    </div>
  );
}
