export interface UxAuditReport {
  ux_score: number;
  heuristics_score: number;
  accessibility_score: number;
  hierarchy_score: number;
  laws_compliance: {
    fitts_law: boolean;
    hicks_law: boolean;
    miller_law: boolean;
    jakobs_law: boolean;
    aesthetic_usability: boolean;
    serial_position: boolean;
    doherty_threshold: boolean;
    peak_end_rule: boolean;
  };
  violations: Array<{
    title: string;
    severity: "High" | "Medium" | "Low";
    principle: string;
    recommendation: string;
  }>;
  friction_areas: Array<{
    issue: string;
    impact: string;
    recommendation: string;
  }>;
  ai_suggestions: string[];
}
