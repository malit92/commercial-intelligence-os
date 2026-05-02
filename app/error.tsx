"use client";

import { useEffect } from "react";

interface Props {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: Props) {
  useEffect(() => {
    // In a real product, send to telemetry. Here we just log.
    // eslint-disable-next-line no-console
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="max-w-md text-center space-y-4">
        <div className="text-[10px] uppercase tracking-widest text-accent-red">
          Runtime error
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-100">
          Something broke in the prototype
        </h1>
        <p className="text-sm text-slate-400 leading-relaxed">
          The page failed to render. Click below to retry. If it keeps happening, the page is in an
          inconsistent state — return to the dashboard.
        </p>
        {error.digest && (
          <p className="text-[10px] text-slate-600 font-mono break-all">
            digest: {error.digest}
          </p>
        )}
        <div className="pt-2 flex flex-wrap gap-2 justify-center">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm bg-accent-teal text-navy-950 font-medium hover:bg-accent-teal/90 transition-colors"
          >
            Retry
          </button>
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm border border-graphite-700 bg-graphite-800/60 text-slate-300 hover:bg-graphite-700 hover:text-slate-100 transition-colors"
          >
            Return to dashboard
          </a>
        </div>
      </div>
    </div>
  );
}
