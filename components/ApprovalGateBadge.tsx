interface Props {
  label?: string;
}

export default function ApprovalGateBadge({ label = "Human approval required" }: Props) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-2 py-1 rounded border border-accent-amber/40 bg-accent-amber/10 text-accent-amber">
      <span
        aria-hidden="true"
        className="w-1.5 h-1.5 rounded-full bg-accent-amber motion-safe:animate-pulse"
      />
      {label}
    </span>
  );
}
