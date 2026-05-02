/**
 * Vault reader: converts ingested tender markdown files (per
 * `system/schemas/tender-source-schema.md`) from the surrounding Jarvis-test
 * vault into the prototype's `Tender` shape.
 *
 * Default vault path: `../../wiki/sources/tenders/` relative to this prototype.
 * Override with the `VAULT_TENDERS_DIR` environment variable (absolute path).
 *
 * Returns null when the directory does not exist or contains zero ingests, so
 * that `lib/data.ts` can fall back to the demo JSON fixtures.
 */

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Tender, Scores, SignalType, SourceType } from "./types";

// Computed lazily inside resolveVaultDir() so the build tracer does not follow
// filesystem reads at module-load time (avoids NFT whole-project tracing).

interface VaultFrontmatter {
  title?: string;
  slug?: string;
  tender_id?: string | null;
  source_url?: string | null;
  source_portal?: string | null;
  raw_path?: string | null;
  client?: string;
  client_country?: string;
  client_entity_slug?: string;
  geography?: {
    country?: string;
    region?: string | null;
    field_or_license?: string | null;
  };
  service_line?: string;
  technical_scope_summary?: string;
  budget_indication?: number | string | null;
  currency?: string | null;
  contract_duration_months?: number | null;
  known_incumbent?: string | null;
  expected_bidders?: string[];
  past_winner_history?: string[];
  scores?: {
    strategic_fit?: number | null;
    technical_fit?: number | null;
    commercial_fit?: number | null;
    win_probability?: number | null;
  };
  recommendation?: string;
  strategic_relevance?: string;
  lifecycle_status?: string;
  open_questions?: string[];
  tags?: string[];
}

const SIGNAL_TYPE_HEURISTICS: { match: (fm: VaultFrontmatter, body: string) => boolean; signal: SignalType }[] = [
  {
    match: (fm) =>
      Boolean(fm.lifecycle_status === "lost" || /past[\s-]?lost|competitor[\s-]?won/i.test(fm.tags?.join(" ") ?? "")),
    signal: "past-lost-competitor-comparison",
  },
  {
    match: (fm) => /eoi|pre[\s-]?tender|expression[\s-]?of[\s-]?interest/i.test(fm.tags?.join(" ") ?? ""),
    signal: "eoi-pre-tender",
  },
  {
    match: (fm) => Number(fm.contract_duration_months ?? 0) >= 24 || /mega|integrated|offshore/i.test(fm.tags?.join(" ") ?? ""),
    signal: "award-intelligence-mega",
  },
  {
    match: (fm) => (fm.expected_bidders?.length ?? 0) >= 3,
    signal: "past-won-with-competitor-signal",
  },
];

function inferSignalType(fm: VaultFrontmatter, body: string): SignalType {
  for (const h of SIGNAL_TYPE_HEURISTICS) {
    if (h.match(fm, body)) return h.signal;
  }
  return "past-won-integrated";
}

function inferSourceType(fm: VaultFrontmatter): SourceType {
  const tags = (fm.tags ?? []).join(" ").toLowerCase();
  if (tags.includes("eoi")) return "eoi";
  if (tags.includes("press-release") || tags.includes("award")) return "press-release-confirmed";
  if (tags.includes("historical") || tags.includes("tender-pack")) return "historical-tender-pack";
  return "award-intelligence";
}

/** Extract bullet items under a given H2 heading. */
function bulletsUnderHeading(body: string, headingPattern: RegExp): string[] {
  const lines = body.split(/\r?\n/);
  const bullets: string[] = [];
  let inSection = false;
  for (const raw of lines) {
    if (raw.match(/^##\s+/)) {
      if (inSection) break; // next H2 ends the section
      if (headingPattern.test(raw)) inSection = true;
      continue;
    }
    if (!inSection) continue;
    const m = raw.match(/^\s*[-*+\d.]+\s+(.+)$/);
    if (m) bullets.push(m[1].trim());
  }
  return bullets;
}

/** Extract the first paragraph under a given H2 heading. */
function firstParagraphUnderHeading(body: string, headingPattern: RegExp): string {
  const lines = body.split(/\r?\n/);
  let inSection = false;
  let buf: string[] = [];
  for (const raw of lines) {
    if (raw.match(/^##\s+/)) {
      if (inSection) break;
      if (headingPattern.test(raw)) inSection = true;
      continue;
    }
    if (!inSection) continue;
    if (!raw.trim()) {
      if (buf.length) break;
      continue;
    }
    buf.push(raw.trim());
  }
  return buf.join(" ");
}

function clamp1to5(n: unknown): number {
  if (typeof n !== "number" || Number.isNaN(n)) return 0;
  return Math.max(0, Math.min(5, Math.round(n)));
}

function formatGeography(g?: VaultFrontmatter["geography"]): string {
  if (!g) return "Unknown";
  const parts = [g.country, g.region, g.field_or_license].filter((p): p is string => Boolean(p));
  return parts.length ? parts.join(" / ") : "Unknown";
}

function formatContractValue(fm: VaultFrontmatter): string {
  if (fm.budget_indication == null) return "Not disclosed in public source";
  const cur = fm.currency ?? "USD";
  return `${cur} ${fm.budget_indication}`;
}

function inferStrategicRelevance(fm: VaultFrontmatter): "high" | "medium" | "low" {
  const v = (fm.strategic_relevance ?? "").toLowerCase();
  if (v.includes("high")) return "high";
  if (v.includes("low")) return "low";
  return "medium";
}

function vaultRecordToTender(filePath: string, raw: string): Tender | null {
  let parsed;
  try {
    parsed = matter(raw);
  } catch (e) {
    console.warn(`[vault-reader] failed to parse frontmatter: ${filePath}`, e);
    return null;
  }
  const fm = (parsed.data ?? {}) as VaultFrontmatter;
  const body = parsed.content ?? "";

  if (!fm.slug || !fm.title) {
    console.warn(`[vault-reader] missing required slug/title: ${filePath}`);
    return null;
  }

  const winner = fm.past_winner_history?.[0] ?? null;
  const knownBidders = [
    ...(fm.expected_bidders ?? []),
    ...(fm.known_incumbent ? [fm.known_incumbent] : []),
  ];

  const scores: Scores = {
    strategicFit: clamp1to5(fm.scores?.strategic_fit),
    technicalFit: clamp1to5(fm.scores?.technical_fit),
    commercialFit: clamp1to5(fm.scores?.commercial_fit),
    winProbability: clamp1to5(fm.scores?.win_probability),
  };

  const technicalScope =
    fm.technical_scope_summary ??
    firstParagraphUnderHeading(body, /^##\s+(?:\d+\.\s+)?Technical scope/i) ??
    "";

  const commercialSignal =
    firstParagraphUnderHeading(body, /^##\s+(?:\d+\.\s+)?Commercial requirements/i) ||
    firstParagraphUnderHeading(body, /^##\s+(?:\d+\.\s+)?Executive summary/i) ||
    "";

  const winThemes = bulletsUnderHeading(body, /^##\s+(?:\d+\.\s+)?Win themes/i);
  const risks = bulletsUnderHeading(body, /^##\s+(?:\d+\.\s+)?Risks/i);

  return {
    id: fm.slug,
    title: fm.title,
    client: fm.client ?? "Unknown",
    geography: formatGeography(fm.geography),
    serviceLine: fm.service_line ?? "Unspecified",
    signalType: inferSignalType(fm, body),
    winner,
    knownBidders,
    contractValue: formatContractValue(fm),
    contractType: "Vault-ingested tender",
    strategicRelevance: inferStrategicRelevance(fm),
    scores,
    technicalScope,
    commercialSignal,
    winThemes,
    risks,
    recommendation:
      fm.recommendation || firstParagraphUnderHeading(body, /^##\s+(?:\d+\.\s+)?Decision engine/i) || "—",
    approvalStatus: fm.lifecycle_status
      ? `Vault lifecycle: ${fm.lifecycle_status}`
      : "Pending — vault ingest",
    sourceType: inferSourceType(fm),
    evidenceStatus: "verified-ingest",
    sourceUrl: fm.source_url ?? "Vault-internal",
    sourceUrlNote: fm.source_portal ?? undefined,
  };
}

function resolveVaultDir(): string {
  if (process.env.VAULT_TENDERS_DIR) return process.env.VAULT_TENDERS_DIR;
  return path.resolve(
    /* turbopackIgnore: true */ process.cwd(),
    "../..",
    "wiki",
    "sources",
    "tenders"
  );
}

/**
 * Read all `.md` files under the vault tenders directory and convert each into
 * a `Tender`. Returns null if the directory is missing or empty.
 */
export function readVaultTenders(): Tender[] | null {
  const dir = resolveVaultDir();
  if (!fs.existsSync(dir)) return null;

  let files: string[];
  try {
    files = fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !f.startsWith("_") && !f.startsWith("."));
  } catch (e) {
    console.warn(`[vault-reader] readdir failed: ${dir}`, e);
    return null;
  }
  if (files.length === 0) return null;

  const tenders: Tender[] = [];
  for (const f of files) {
    const fp = path.join(dir, f);
    try {
      const raw = fs.readFileSync(fp, "utf8");
      const t = vaultRecordToTender(fp, raw);
      if (t) tenders.push(t);
    } catch (e) {
      console.warn(`[vault-reader] read failed: ${fp}`, e);
    }
  }

  return tenders.length ? tenders : null;
}

export interface VaultStatus {
  source: "vault" | "demo-json";
  vaultDir: string;
  vaultExists: boolean;
  count: number;
}

export function getVaultStatus(): VaultStatus {
  const dir = resolveVaultDir();
  const exists = fs.existsSync(dir);
  let count = 0;
  if (exists) {
    try {
      count = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).length;
    } catch {
      count = 0;
    }
  }
  return {
    source: count > 0 ? "vault" : "demo-json",
    vaultDir: dir,
    vaultExists: exists,
    count,
  };
}
