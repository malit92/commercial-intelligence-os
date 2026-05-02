"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const items = [
  { href: "/", label: "Dashboard" },
  { href: "/tenders", label: "Tender Intelligence" },
  { href: "/competitors", label: "Competitor Radar" },
  { href: "/memory", label: "Win/Loss Memory" },
  { href: "/briefs", label: "Briefs" },
  { href: "/sales-actions", label: "Sales Actions" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="border-b border-graphite-700 bg-navy-950/80 backdrop-blur-sm sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0"
          aria-label="Commercial Intelligence OS — home"
        >
          <div className="w-7 h-7 rounded-md bg-gradient-to-br from-accent-teal to-accent-blue grid place-items-center text-navy-950 font-bold text-xs">
            CI
          </div>
          <span className="font-semibold tracking-tight text-slate-100 hidden xs:inline">
            Commercial Intelligence OS
          </span>
          <span className="font-semibold tracking-tight text-slate-100 xs:hidden">
            CI OS
          </span>
          <span className="hidden lg:inline text-[10px] uppercase tracking-widest text-slate-500 border border-slate-700 rounded px-2 py-0.5">
            Public-source demo
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1 text-sm" aria-label="Primary">
          {items.map((it) => {
            const active = isActive(pathname, it.href);
            return (
              <Link
                key={it.href}
                href={it.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "px-3 py-1.5 rounded-md transition-colors",
                  active
                    ? "text-accent-teal bg-accent-teal/10"
                    : "text-slate-300 hover:text-slate-100 hover:bg-graphite-800"
                )}
              >
                {it.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md text-slate-300 hover:text-slate-100 hover:bg-graphite-800 transition-colors"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {open ? (
              <path
                d="M5 5l10 10M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            ) : (
              <>
                <path d="M3 6h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M3 10h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        className={cn(
          "md:hidden border-t border-graphite-800 bg-navy-950/95 backdrop-blur-sm overflow-hidden transition-[max-height] duration-200 ease-out",
          open ? "max-h-96" : "max-h-0"
        )}
      >
        <nav className="px-4 py-3 flex flex-col gap-1 text-sm" aria-label="Mobile">
          {items.map((it) => {
            const active = isActive(pathname, it.href);
            return (
              <Link
                key={it.href}
                href={it.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "px-3 py-2 rounded-md transition-colors",
                  active
                    ? "text-accent-teal bg-accent-teal/10"
                    : "text-slate-300 hover:text-slate-100 hover:bg-graphite-800"
                )}
              >
                {it.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
