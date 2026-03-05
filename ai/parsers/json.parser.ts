import { z } from "zod";

export const ScoringResultSchema = z.object({
  clarity: z.number().min(0).max(100),
  trust: z.number().min(0).max(100),
  offerStrength: z.number().min(0).max(100),
  pricingPsychology: z.number().min(0).max(100),
  ctaVisibility: z.number().min(0).max(100),
  cognitiveOverload: z.number().min(0).max(100),
  overallScore: z.number().min(0).max(100),
});

export const StructuredPageContentSchema = z.object({
  url: z.string(),
  heroHeadline: z.string(),
  heroSubheadline: z.string(),
  mainCtas: z.array(z.string()),
  trustSignals: z.array(z.string()),
  pricingDetails: z.string(),
  pageText: z.string(),
});

export const IssueSchema = z.object({
  id: z.string(),
  category: z.enum(['Clarity', 'Trust', 'Offer', 'Pricing', 'CTA', 'CognitiveLoad']),
  whatIsWrong: z.string(),
  whyItHurts: z.string(),
  exactFix: z.string(),
  improvedCopy: z.string().nullable(),
  layoutSuggestion: z.string().nullable(),
  abTestVariation: z.string().nullable(),
  priority: z.enum(['High', 'Medium', 'Low']),
  estimatedLiftPercent: z.number(),
});

export const QuickWinSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  impact: z.enum(['High', 'Medium', 'Low']),
});

export const ScanReportSchema = z.object({
  score: ScoringResultSchema,
  issues: z.array(IssueSchema),
  quickWins: z.array(QuickWinSchema),
});

export const ComparisonSchema = z.object({
  yourScore: z.number().min(0).max(100),
  competitorScore: z.number().min(0).max(100),
  gaps: z.array(z.object({
    category: z.string(),
    yourPerformance: z.string(),
    competitorPerformance: z.string(),
    recommendation: z.string(),
  })),
  winningEdge: z.string(),
  revenueGaps: z.string(),
});

