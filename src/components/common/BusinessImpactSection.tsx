import React from "react";
import type { BusinessImpactDetail } from "../../types/cia-services";
import type { BusinessImpactSectionProps } from "../../types/componentPropExports";
import { getBusinessImpactIcon } from "../../constants/uiConstants";
import { getCIAColors } from "../../utils/ciaColorUtils";
import { WidgetClasses, cn } from "../../utils/tailwindClassHelpers";
import RiskLevelBadge from "./RiskLevelBadge";

/** Impact categories in display order, with their category-specific facts. */
const CATEGORIES = [
  "financial",
  "operational",
  "reputational",
  "strategic",
  "regulatory",
] as const;

type ImpactCategory = (typeof CATEGORIES)[number];

/**
 * Category-specific extra facts, e.g. annual revenue loss for financial impact.
 */
function getFacts(
  category: ImpactCategory,
  detail: BusinessImpactDetail
): [string, string][] {
  const facts: Record<ImpactCategory, [string, string | undefined]> = {
    financial: ["Annual Revenue Loss", detail.annualRevenueLoss],
    operational: ["Mean Time to Recover", detail.meanTimeToRecover],
    reputational: ["Reputation", detail.reputationalImpact],
    strategic: ["Competitive Advantage", detail.competitiveAdvantage],
    regulatory: ["Compliance", detail.complianceImpact],
  };
  const [label, value] = facts[category];
  return value ? [[label, value]] : [];
}

/**
 * Lists the business impact of one CIA component by category.
 *
 * ## Business Perspective
 *
 * Shows how a security level affects finances, operations, reputation,
 * strategy, and regulatory standing, each with its own risk level. 💼
 *
 * @example
 * ```tsx
 * <BusinessImpactSection impact={impact} component="availability" />
 * ```
 */
const BusinessImpactSection: React.FC<BusinessImpactSectionProps> = ({
  impact,
  component,
  testId = "business-impact-section",
}) => {
  const colors = getCIAColors(component);

  return (
    <div data-testid={testId}>
      <p className={cn(WidgetClasses.body, "mb-sm")} data-testid={`${testId}-summary`}>
        {impact.summary || "No business impact data available"}
      </p>

      <ul className="space-y-sm">
        {CATEGORIES.map((category) => {
          const detail = impact[category];
          if (!detail) return null;
          const name = `${category.charAt(0).toUpperCase()}${category.slice(1)}`;
          const violations = detail.complianceViolations ?? [];

          return (
            <li key={category} className={cn("rounded-md p-md", colors.bg)}>
              <div className="flex flex-wrap items-center justify-between gap-xs">
                <h4 className={cn("flex items-center gap-xs text-body font-semibold", colors.text)}>
                  <span aria-hidden="true">{getBusinessImpactIcon(category)}</span>
                  <span>{name} Impact</span>
                </h4>
                {detail.riskLevel && (
                  <RiskLevelBadge
                    risk={detail.riskLevel}
                    testId={`${testId}-${category}-risk`}
                  />
                )}
              </div>
              <p className="mt-xs text-body text-gray-700 dark:text-gray-300">
                {detail.description || `No ${category} impact information available`}
              </p>
              {getFacts(category, detail).map(([label, value]) => (
                <p key={label} className="mt-xs text-caption text-gray-700 dark:text-gray-300">
                  <span className="font-semibold">{label}: </span>
                  {value}
                </p>
              ))}
              {violations.length > 0 && (
                <p className="mt-xs text-caption text-gray-700 dark:text-gray-300">
                  <span className="font-semibold">Potential Violations: </span>
                  {violations.join(", ")}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default BusinessImpactSection;
