/**
 * Cost Calculation Utilities
 *
 * This module provides business-oriented cost calculation functions for
 * security implementations across the CIA triad.
 *
 * ## Business Perspective
 *
 * These utilities help organizations understand the financial implications
 * of different security level choices. They provide consistent cost models
 * that can be used for budgeting and ROI analysis. 💰
 *
 * ## Cost model (single source of truth)
 *
 * All monetary values are in USD. The canonical per-level base costs live
 * in `BASE_IMPLEMENTATION_COSTS` in `../constants/costConstants`:
 *
 * | Level    | CAPEX (USD) | OPEX (USD/year) |
 * |----------|-------------|-----------------|
 * | None     | 0           | 0               |
 * | Low      | 5,000       | 2,000           |
 * | Moderate | 15,000      | 5,000           |
 * | High     | 50,000      | 15,000          |
 * | Very High| 200,000     | 50,000          |
 *
 * Every other cost figure in the codebase (CIADetails capex/opex in the
 * security data files, default data providers, factories) is derived from
 * that table. Invalid inputs throw `RangeError` instead of silently
 * falling back to a default level, size, or industry.
 *
 * @packageDocumentation
 */

import {
  BASE_IMPLEMENTATION_COSTS,
  INDUSTRY_COST_FACTORS,
  ORGANIZATION_SIZE_MULTIPLIERS,
} from "../constants/costConstants";
import {
  SecurityLevel,
  getSecurityLevelValue,
  parseSecurityLevel,
} from "../types/cia";

// Export the types so they can be imported elsewhere
export type OrganizationSize = "small" | "medium" | "large" | "enterprise";
export type Industry =
  | "general"
  | "financial"
  | "healthcare"
  | "government"
  | "retail"
  | "technology"
  | "manufacturing";

export interface CostResult {
  /** Capital expenditure in USD */
  capex: number;
  /** Annual operational expenditure in USD */
  opex: number;
}

/**
 * Parse a security level input into the canonical SecurityLevel union.
 *
 * Accepts canonical names case-insensitively (see parseSecurityLevel in
 * types/cia, including the "medium" alias and "very_high"/"very-high").
 *
 * @throws {RangeError} If the value is not a recognised security level
 */
function normalizeSecurityLevel(
  level: string | SecurityLevel | undefined
): SecurityLevel {
  const parsed = parseSecurityLevel(level);
  if (!parsed) {
    throw new RangeError(
      `Invalid security level: ${JSON.stringify(level)}. Expected one of: None, Low, Moderate, High, Very High.`
    );
  }
  return parsed;
}

/**
 * Calculate implementation cost based on security level
 *
 * @param securityLevel - Security level (canonical names, case-insensitive)
 * @param orgSize - Organization size multiplier key
 * @param industry - Industry cost factor key
 * @returns CAPEX/OPEX in USD for a medium/general organization by default
 * @throws {RangeError} For unrecognised level, organization size, or industry
 */
export function calculateImplementationCost(
  securityLevel: SecurityLevel | string,
  orgSize: OrganizationSize = "medium",
  industry: Industry = "general"
): CostResult {
  const normalizedLevel = normalizeSecurityLevel(securityLevel);
  const baseCosts = BASE_IMPLEMENTATION_COSTS[normalizedLevel];

  const sizeFactor = getSizeFactor(orgSize);
  const industryFactor = getIndustryFactor(industry);

  return {
    capex: Math.round(baseCosts.capex * sizeFactor * industryFactor),
    opex: Math.round(baseCosts.opex * sizeFactor * industryFactor),
  };
}

/**
 * Calculate total security costs across all CIA components
 *
 * @throws {RangeError} For unrecognised inputs (see calculateImplementationCost)
 */
export function calculateTotalSecurityCost(
  availabilityLevel: SecurityLevel,
  integrityLevel: SecurityLevel,
  confidentialityLevel: SecurityLevel,
  orgSize: OrganizationSize = "medium",
  industry: Industry = "general"
): {
  availabilityCost: CostResult;
  integrityCost: CostResult;
  confidentialityCost: CostResult;
  totalCapex: number;
  totalOpex: number;
  totalCost: number;
} {
  const availabilityCost = calculateImplementationCost(
    availabilityLevel,
    orgSize,
    industry
  );
  const integrityCost = calculateImplementationCost(
    integrityLevel,
    orgSize,
    industry
  );
  const confidentialityCost = calculateImplementationCost(
    confidentialityLevel,
    orgSize,
    industry
  );

  const totalCapex =
    availabilityCost.capex + integrityCost.capex + confidentialityCost.capex;
  const totalOpex =
    availabilityCost.opex + integrityCost.opex + confidentialityCost.opex;

  return {
    availabilityCost,
    integrityCost,
    confidentialityCost,
    totalCapex,
    totalOpex,
    totalCost: totalCapex + totalOpex,
  };
}

/**
 * Calculate security ROI
 *
 * ROI is undefined when there is no security investment to compare
 * against, so a non-positive `securityCost` throws rather than returning
 * `Infinity`. A payback period of `Infinity` means the investment never
 * pays back (no cost avoidance), which is a meaningful finite-timeframe
 * answer and is documented as such.
 *
 * @throws {RangeError} For non-finite/negative inputs, a non-positive
 *   security cost, or a non-positive timeframe
 */
export function calculateSecurityROI(
  securityCost: number,
  riskReductionPercent: number,
  potentialLoss: number,
  timeframeYears: number = 3
): {
  roi: number;
  roiPercentage: string;
  paybackPeriodMonths: number;
  costAvoidance: number;
} {
  if (!Number.isFinite(securityCost) || securityCost <= 0) {
    throw new RangeError(
      `securityCost must be a positive finite number, got ${securityCost}. ROI is undefined without an investment.`
    );
  }
  if (!Number.isFinite(riskReductionPercent) || riskReductionPercent < 0) {
    throw new RangeError(
      `riskReductionPercent must be a finite non-negative number, got ${riskReductionPercent}.`
    );
  }
  if (!Number.isFinite(potentialLoss) || potentialLoss < 0) {
    throw new RangeError(
      `potentialLoss must be a finite non-negative number, got ${potentialLoss}.`
    );
  }
  if (!Number.isFinite(timeframeYears) || timeframeYears <= 0) {
    throw new RangeError(
      `timeframeYears must be a positive finite number, got ${timeframeYears}.`
    );
  }

  const riskReduction = riskReductionPercent / 100;

  const annualCostAvoidance = potentialLoss * riskReduction;

  const costAvoidance = annualCostAvoidance * timeframeYears;

  const roi = (costAvoidance - securityCost) / securityCost;

  const roiPercentage = `${Math.round(roi * 100)}%`;

  const paybackPeriodMonths =
    annualCostAvoidance > 0
      ? Number(((securityCost / annualCostAvoidance) * 12).toFixed(1))
      : Infinity;

  return {
    roi,
    roiPercentage,
    paybackPeriodMonths,
    costAvoidance,
  };
}

/**
 * Get recommended budget allocation based on security levels
 *
 * @throws {RangeError} For a negative/non-finite budget or invalid levels
 */
export function getRecommendedBudgetAllocation(
  totalBudget: number,
  availabilityLevel: SecurityLevel,
  integrityLevel: SecurityLevel,
  confidentialityLevel: SecurityLevel
): {
  availability: number;
  integrity: number;
  confidentiality: number;
} {
  if (!Number.isFinite(totalBudget) || totalBudget < 0) {
    throw new RangeError(
      `totalBudget must be a finite non-negative number, got ${totalBudget}.`
    );
  }

  const availabilityValue = getSecurityLevelValue(availabilityLevel);
  const integrityValue = getSecurityLevelValue(integrityLevel);
  const confidentialityValue = getSecurityLevelValue(confidentialityLevel);

  const totalValue = availabilityValue + integrityValue + confidentialityValue;

  if (totalValue === 0) {
    return {
      availability: Math.round(totalBudget / 3),
      integrity: Math.round(totalBudget / 3),
      confidentiality: Math.round(totalBudget / 3),
    };
  }

  const availabilityBudget = Math.round(
    (availabilityValue / totalValue) * totalBudget
  );
  const integrityBudget = Math.round(
    (integrityValue / totalValue) * totalBudget
  );
  const confidentialityBudget = Math.round(
    (confidentialityValue / totalValue) * totalBudget
  );

  return {
    availability: availabilityBudget,
    integrity: integrityBudget,
    confidentiality: confidentialityBudget,
  };
}

// Helper functions

function getSizeFactor(size: OrganizationSize): number {
  const factor = ORGANIZATION_SIZE_MULTIPLIERS[size];
  if (factor === undefined) {
    throw new RangeError(
      `Invalid organization size: ${JSON.stringify(size)}. Expected one of: ${Object.keys(ORGANIZATION_SIZE_MULTIPLIERS).join(", ")}.`
    );
  }
  return factor;
}

function getIndustryFactor(industry: Industry): number {
  const factor = INDUSTRY_COST_FACTORS[industry];
  if (factor === undefined) {
    throw new RangeError(
      `Invalid industry: ${JSON.stringify(industry)}. Expected one of: ${Object.keys(INDUSTRY_COST_FACTORS).join(", ")}.`
    );
  }
  return factor;
}
