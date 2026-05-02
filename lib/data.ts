import tendersJson from "@/data/tenders.json";
import competitorsJson from "@/data/competitors.json";
import briefsJson from "@/data/briefs.json";
import patternsJson from "@/data/patterns.json";
import type { Tender, Competitor, Brief, PatternsBundle } from "./types";
import { readVaultTenders, getVaultStatus, type VaultStatus } from "./vault-reader";

const demoTenders: Tender[] = tendersJson as Tender[];

/**
 * Tenders are read from the vault first (`wiki/sources/tenders/*.md`); when the
 * vault directory is missing or empty, we fall back to the static demo
 * fixtures. This way an ingest performed via `system/prompts/ingest-tender-source.md`
 * appears in the prototype on the next build with zero code changes.
 */
const vaultTenders = readVaultTenders();
export const tenders: Tender[] = vaultTenders ?? demoTenders;
export const dataSource: VaultStatus = getVaultStatus();

export const competitors: Competitor[] = competitorsJson as Competitor[];
export const briefs: Brief[] = briefsJson as Brief[];
export const patterns: PatternsBundle = patternsJson as PatternsBundle;

export function getTenderById(id: string): Tender | undefined {
  return tenders.find((t) => t.id === id);
}

export function getBriefByTenderId(tenderId: string): Brief | undefined {
  return briefs.find((b) => b.tenderId === tenderId);
}

export function getCompetitorById(id: string): Competitor | undefined {
  return competitors.find((c) => c.id === id);
}

export const kpis = {
  publicSourcesAnalyzed: tenders.length,
  serviceLinesMapped: new Set(tenders.map((t) => t.serviceLine)).size,
  competitorsDetected: competitors.length,
  winLossSignals:
    patterns.wonExamples.length +
    patterns.lostOrCompetitorWonExamples.length +
    patterns.eoiOrPreTenderExamples.length,
  executiveBriefsGenerated: briefs.length,
  patternsDetected: patterns.patternsDetected.length,
};
