import { ScoringResult } from './ai.types';

export interface Issue {
  id: string;
  category: string; // 'Clarity' | 'Trust' | 'Offer' | etc.
  whatIsWrong: string;
  whyItHurts: string;
  exactFix: string;
  improvedCopy: string | null;
  layoutSuggestion: string | null;
  abTestVariation: string | null;
  priority: 'High' | 'Medium' | 'Low';
  estimatedLiftPercent: number; // estimated CR lift of fixing this
}

export interface QuickWin {
  id: string;
  title: string;
  description: string;
  impact: string; // High, Medium, Low
}

export interface ScanReport {
  score: ScoringResult;
  issues: Issue[];
  quickWins: QuickWin[];
}

export interface ScanRecord {
  id: string;
  userId: string;
  url: string;
  frictionScore: number;
  revenueLeakage: number;
  reportJson: ScanReport;
  createdAt: Date;
}
