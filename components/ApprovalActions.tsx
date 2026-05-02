"use client";

import { useEffect, useState } from "react";
import Button from "./Button";
import { cn } from "@/lib/cn";

type Status = "pending" | "approved" | "rejected";

interface Props {
  briefId: string;
}

const STORAGE_KEY = "ci-os.brief-status";

function readState(): Record<string, Status> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, Status>) : {};
  } catch {
    return {};
  }
}

function writeState(state: Record<string, Status>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore quota / privacy errors */
  }
}

export default function ApprovalActions({ briefId }: Props) {
  const [status, setStatus] = useState<Status>("pending");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const state = readState();
    if (state[briefId]) setStatus(state[briefId]);
    setHydrated(true);
  }, [briefId]);

  function update(next: Status) {
    setStatus(next);
    const state = readState();
    state[briefId] = next;
    writeState(state);
  }

  function reset() {
    setStatus("pending");
    const state = readState();
    delete state[briefId];
    writeState(state);
  }

  return (
    <div className="space-y-3">
      <div
        className={cn(
          "rounded-md border px-3 py-2 text-xs flex items-center justify-between gap-3",
          status === "approved" && "border-accent-teal/40 bg-accent-teal/10 text-accent-teal",
          status === "rejected" && "border-accent-red/40 bg-accent-red/10 text-accent-red",
          status === "pending" && "border-graphite-700 bg-graphite-800/40 text-slate-400"
        )}
        role="status"
        aria-live="polite"
      >
        <span>
          Status:{" "}
          <span className="font-medium">
            {hydrated
              ? status === "approved"
                ? "Approved (local-only, demo)"
                : status === "rejected"
                ? "Rejected (local-only, demo)"
                : "Pending review"
              : "Pending review"}
          </span>
        </span>
        {hydrated && status !== "pending" && (
          <button
            type="button"
            onClick={reset}
            className="text-[10px] uppercase tracking-widest text-slate-500 hover:text-slate-200 transition-colors"
          >
            Reset
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant="primary"
          onClick={() => update("approved")}
          aria-pressed={status === "approved"}
          disabled={status === "approved"}
        >
          Approve
        </Button>
        <Button
          variant="danger"
          onClick={() => update("rejected")}
          aria-pressed={status === "rejected"}
          disabled={status === "rejected"}
        >
          Reject
        </Button>
        <Button variant="ghost" onClick={() => alert("Annotation editor — not in v1 demo")}>
          Annotate
        </Button>
        <Button variant="ghost" onClick={() => window.print()}>
          Export PDF
        </Button>
      </div>
      <p className="text-[10px] text-slate-500">
        Status persists in your browser only (localStorage). Demo prototype — no server-side state.
      </p>
    </div>
  );
}
