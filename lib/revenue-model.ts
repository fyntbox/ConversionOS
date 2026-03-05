export interface RevenueModelInput {
  monthlyTraffic: number;
  currentCR: number; // in percentage, e.g., 2.1 for 2.1%
  avgOrderValue: number;
  frictionReductionPercent: number; // how much friction is reduced, e.g., 10 for 10%
}

export interface RevenueModelOutput {
  currentMonthlyRevenue: number;
  projectedMonthlyRevenue: number;
  revenueLift: number;
  projectedCR: number;
}

/**
 * Calculates the projected revenue impact of reducing conversion friction.
 * Keep it simple initially:
 * Projected CR Lift = Friction Reduction % * Sensitivity Multiplier (assume 0.5 for now to be conservative)
 * Potential Revenue = Monthly Traffic * Improved CR * Avg Order Value
 */
export function calculateRevenueImpact(input: RevenueModelInput): RevenueModelOutput {
  const SENSITIVITY_MULTIPLIER = 0.5;

  // Convert percentages to decimals for calculation
  const currentCRDecimal = input.currentCR / 100;
  
  const currentMonthlyRevenue = input.monthlyTraffic * currentCRDecimal * input.avgOrderValue;

  // Calculate projected CR improvement (e.g., 10% friction reduction -> 5% CR lift relative)
  const relativeCRLift = (input.frictionReductionPercent / 100) * SENSITIVITY_MULTIPLIER;
  
  const projectedCRDecimal = currentCRDecimal * (1 + relativeCRLift);
  const projectedCR = projectedCRDecimal * 100;

  const projectedMonthlyRevenue = input.monthlyTraffic * projectedCRDecimal * input.avgOrderValue;
  const revenueLift = projectedMonthlyRevenue - currentMonthlyRevenue;

  return {
    currentMonthlyRevenue: parseFloat(currentMonthlyRevenue.toFixed(2)),
    projectedMonthlyRevenue: parseFloat(projectedMonthlyRevenue.toFixed(2)),
    revenueLift: parseFloat(revenueLift.toFixed(2)),
    projectedCR: parseFloat(projectedCR.toFixed(2)),
  };
}
