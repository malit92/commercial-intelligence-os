import Link from "next/link";
import EmptyState from "@/components/EmptyState";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center fade-in-up">
      <EmptyState
        illustration="off-map"
        title="That route is off the map"
        description={
          <>
            <span className="block mb-1 text-[10px] uppercase tracking-widest text-accent-teal">
              404 · not found
            </span>
            The page you requested doesn&apos;t exist in the current intelligence index. The system
            may not have ingested it yet, or the URL has changed.
          </>
        }
        action={
          <div className="flex flex-wrap gap-2 justify-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm bg-accent-teal text-navy-950 font-medium hover:bg-accent-teal/90 transition-colors"
            >
              Return to dashboard
            </Link>
            <Link
              href="/tenders"
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm border border-graphite-700 bg-graphite-800/60 text-slate-300 hover:bg-graphite-700 hover:text-slate-100 transition-colors"
            >
              View tenders
            </Link>
          </div>
        }
        className="max-w-lg border-graphite-800 bg-graphite-900/40"
      />
    </div>
  );
}
