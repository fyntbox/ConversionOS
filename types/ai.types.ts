export interface ScoringResult {
  clarity: number;           // 0-100
  trust: number;             // 0-100
  offerStrength: number;     // 0-100
  pricingPsychology: number; // 0-100
  ctaVisibility: number;     // 0-100
  cognitiveOverload: number; // 0-100
  overallScore: number;      // 0-100
}

export interface StructuredPageContent {
  url: string;
  heroHeadline: string;
  heroSubheadline: string;
  mainCtas: string[];
  trustSignals: string[];
  pricingDetails: string;
  pageText: string;
}
