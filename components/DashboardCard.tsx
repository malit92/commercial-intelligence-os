import Link from "next/link";
import { cn } from "@/lib/cn";

type Accent = "teal" | "blue" | "amber";

const accentMap: Record<Accent, string> = {
  teal: "from-accent-teal/15 border-accent-teal/40 hover:border-accent-teal/70",
  blue: "from-accent-blue/15 border-accent-blue/40 hover:border-accent-blue/70",
  amber: "from-accent-amber/15 border-accent-amber/40 hover:border-accent-amber/70",
};

interface Props {
  title: string;
  description: string;
  href: string;
  accent?: Accent;
  comingSoon?: boolean;
}

export default function DashboardCard({
  title,
  description,
  href,
  accent = "teal",
  comingSoon = false,
}: Props) {
  return (
    <Link
      href={href}
      aria-disabled={comingSoon || undefined}
      className={cn(
        "group relative block h-full rounded-lg border bg-gradient-to-br to-transparent p-5 transition-all motion-safe:hover:-translate-y-0.5",
        accentMap[accent]
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="font-semibold text-slate-100 tracking-tight">{title}</h3>
          {comingSoon && (
            <span className="text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded border border-slate-600 bg-slate-700/30 text-slate-400">
              Coming soon
            </span>
          )}
        </div>
        <span aria-hidden="true" className="text-slate-500 transition-colors group-hover:text-slate-300">
          →
        </span>
      </div>
      <p className="mt-2 text-sm text-slate-400 leading-relaxed">{description}</p>
    </Link>
  );
}
