export type SignalType =
  | "past-won-with-competitor-signal"
  | "past-won-integrated"
  | "award-intelligence-mega"
  | "eoi-pre-tender"
  | "past-lost-competitor-comparison";

export type SourceType =
  | "award-intelligence"
  | "press-release-confirmed"
  | "eoi"
  | "historical-tender-pack";

export interface Scores {
  strategicFit: number;
  technicalFit: number;
  commercialFit: number;
  winProbability: number;
}

export interface Tender {
  id: string;
  title: string;
  client: string;
  geography: string;
  serviceLine: string;
  signalType: SignalType;
  winner: string | null;
  knownBidders: string[];
  contractValue: string;
  contractType: string;
  strategicRelevance: "high" | "medium" | "low";
  scores: Scores;
  technicalScope: string;
  commercialSignal: string;
  winThemes: string[];
  risks: string[];
  recommendation: string;
  approvalStatus: string;
  sourceType: SourceType;
  evidenceStatus: "public-source-demo" | "internal" | "verified-ingest";
  sourceUrl: string;
  sourceUrlNote?: string;
}

export interface CompetitorExample {
  tenderId: string;
  summary: string;
}

export interface Competitor {
  id: string;
  name: string;
  publicSourceSignals: number;
  wonExamples: CompetitorExample[];
  lostExamples: CompetitorExample[];
  procurementSideSignals?: CompetitorExample[];
  serviceLines: string[];
  regions: string[];
  strengthSignals: string[];
  weaknessSignals: string[];
  evidenceNote: string;
}

export interface BriefKeyFacts {
  what: string;
  who: string;
  where: string;
  when: string;
  howMuch: string;
}

export interface Brief {
  id: string;
  tenderId: string;
  subject: string;
  decisionRequired: string;
  tldr: string;
  keyFacts: BriefKeyFacts;
  strategicSignal: string;
  commercialImplication: string;
  risks: string[];
  winThemes: string[];
  recommendedAction: string;
  sourceEvidence: string[];
  humanApprovalGate: string;
  generatedDate: string;
}

export interface Pattern {
  id: string;
  title: string;
  evidence: string[];
  summary: string;
  transferability: string;
}

export interface PatternsBundle {
  wonExamples: { tenderId: string; winner: string; category: string }[];
  lostOrCompetitorWonExamples: {
    tenderId: string;
    winner: string;
    lostBy: string[];
    category: string;
  }[];
  eoiOrPreTenderExamples: { tenderId: string; category: string }[];
  awardIntelligenceExamples: { tenderId: string; category: string }[];
  patternsDetected: Pattern[];
}
