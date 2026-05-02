"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Tender } from "@/lib/types";
import TenderCard from "./TenderCard";
import EmptyState from "./EmptyState";
import { cn } from "@/lib/cn";

interface Props {
  tenders: Tender[];
}

export default function TenderFilter({ tenders }: Props) {
  const [q, setQ] = useState("");
  const [signal, setSignal] = useState<string>("all");

  const signalOptions = useMemo(() => {
    const set = new Set(tenders.map((t) => t.signalType));
    return ["all", ...Array.from(set)];
  }, [tenders]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return tenders.filter((t) => {
      if (signal !== "all" && t.signalType !== signal) return false;
      if (!needle) return true;
      const haystack = [
        t.title,
        t.client,
        t.geography,
        t.serviceLine,
        t.winner ?? "",
        t.knownBidders.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [tenders, q, signal]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-3">
        <label className="flex-1">
          <span className="sr-only">Search tenders</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by client, region, service line, winner…"
            className={cn(
              "w-full rounded-md border border-graphite-700 bg-graphite-900/60",
              "px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500",
              "focus:border-accent-teal/60 focus:bg-graphite-800/60 transition-colors"
            )}
          />
        </label>
        <label className="sm:w-56">
          <span className="sr-only">Filter by signal type</span>
          <select
            value={signal}
            onChange={(e) => setSignal(e.target.value)}
            className={cn(
              "w-full rounded-md border border-graphite-700 bg-graphite-900/60",
              "px-3 py-2 text-sm text-slate-100",
              "focus:border-accent-teal/60 focus:bg-graphite-800/60 transition-colors"
            )}
          >
            {signalOptions.map((s) => (
              <option key={s} value={s}>
                {s === "all" ? "All signal types" : s.replace(/-/g, " ")}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="text-xs text-slate-500">
        {filtered.length} of {tenders.length} tenders
        {q && (
          <>
            {" "}matching <span className="text-slate-300">"{q}"</span>
          </>
        )}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          illustration="search"
          title="No tenders match your filters"
          description="Try clearing the search box or selecting a different signal type."
          action={
            <button
              type="button"
              onClick={() => {
                setQ("");
                setSignal("all");
              }}
              className="text-sm text-accent-teal hover:text-slate-100 transition-colors"
            >
              Clear filters
            </button>
          }
        />
      ) : (
        <div
          key={`${q}|${signal}`}
          className="stagger-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr"
        >
          {filtered.map((t) => (
            <TenderCard key={t.id} tender={t} />
          ))}
        </div>
      )}

      {/* Hidden screen-reader-friendly link to the full list as fallback. */}
      <p className="sr-only">
        <Link href="/">Return to dashboard</Link>
      </p>
    </div>
  );
}
