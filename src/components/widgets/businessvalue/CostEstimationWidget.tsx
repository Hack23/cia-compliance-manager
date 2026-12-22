import React, { useMemo } from "react";
import { WIDGET_ICONS, WIDGET_TITLES } from "../../../constants/appConstants";
import { COST_ESTIMATION_WIDGET_IDS } from "../../../constants/testIds";
import { getDefaultExpertise } from "../../../data/componentFallbacks";
import { useCIAContentService } from "../../../hooks/useCIAContentService";
import type { CIAComponent, SecurityLevel } from "../../../types/cia";
import type { CostEstimationWidgetProps } from "../../../types/widget-props";
import { CIA_COMPONENTS } from "../../../utils/ciaColorUtils";
import { calculateTotalSecurityCost } from "../../../utils/costCalculationUtils";
import { formatCurrency } from "../../../utils/formatUtils";
import logger from "../../../utils/logger";
import { getImplementationComplexity } from "../../../utils/riskUtils";
import { getSecurityLevelValue } from "../../../utils/securityLevelUtils";
import { WidgetClasses, cn } from "../../../utils/tailwindClassHelpers";
import { isArray, isString } from "../../../utils/typeGuards";
import CIAComponentCard from "../../common/CIAComponentCard";
import KeyValuePair from "../../common/KeyValuePair";
import ProgressBar from "../../common/ProgressBar";
import SecurityLevelIndicator from "../../common/SecurityLevelIndicator";
import WidgetContainer from "../../common/WidgetContainer";
import WidgetErrorBoundary from "../../common/WidgetErrorBoundary";

/** Full-time equivalents needed to implement each level. */
const IMPLEMENTATION_FTE: Record<SecurityLevel, number> = {
  None: 0.1,
  Low: 0.25,
  Moderate: 0.5,
  High: 1,
  "Very High": 2,
};

const LEVEL_TEST_IDS: Record<CIAComponent, string> = {
  confidentiality: COST_ESTIMATION_WIDGET_IDS.label("conf-level"),
  integrity: COST_ESTIMATION_WIDGET_IDS.label("int-level"),
  availability: COST_ESTIMATION_WIDGET_IDS.label("avail-level"),
};

/**
 * Personnel estimate, driven by the most demanding component.
 */
function getFteRequirements(levels: SecurityLevel[]): {
  implementation: number;
  maintenance: number;
  total: number;
} {
  const implementation = Math.max(
    ...levels.map((level) => IMPLEMENTATION_FTE[level] ?? 0.5)
  );
  const maintenance = Number((implementation * 0.6).toFixed(1));
  return {
    implementation,
    maintenance,
    total: Number((implementation + maintenance).toFixed(1)),
  };
}

/**
 * Read `expertiseRequired` from loosely typed service data.
 */
function readExpertise(details: unknown): string[] | null {
  if (typeof details !== "object" || details === null) return null;
  const { expertiseRequired } = details as { expertiseRequired?: unknown };
  if (isString(expertiseRequired)) return [expertiseRequired];
  return isArray(expertiseRequired) &&
    expertiseRequired.every((item) => isString(item))
    ? (expertiseRequired as string[])
    : null;
}

/**
 * Widget for estimating implementation and operational costs
 *
 * ## Business Perspective
 *
 * This widget provides financial stakeholders with cost estimates
 * for implementing and maintaining the selected security levels,
 * helping with budget planning and investment decisions related
 * to security initiatives. 💲
 */
const CostEstimationWidget: React.FC<CostEstimationWidgetProps> = ({
  availabilityLevel,
  integrityLevel,
  confidentialityLevel,
  className = "",
  testId = COST_ESTIMATION_WIDGET_IDS.root,
}) => {
  const {
    ciaContentService,
    error: serviceError,
    isLoading,
  } = useCIAContentService();

  const costs = useMemo(
    () =>
      calculateTotalSecurityCost(
        availabilityLevel,
        integrityLevel,
        confidentialityLevel
      ),
    [availabilityLevel, integrityLevel, confidentialityLevel]
  );
  const complexity = getImplementationComplexity(
    availabilityLevel,
    integrityLevel,
    confidentialityLevel
  );
  const fte = getFteRequirements([
    availabilityLevel,
    integrityLevel,
    confidentialityLevel,
  ]);

  const expertise = useMemo(() => {
    const levels: [CIAComponent, SecurityLevel][] = [
      ["availability", availabilityLevel],
      ["integrity", integrityLevel],
      ["confidentiality", confidentialityLevel],
    ];
    const [component, level] = levels.reduce((highest, current) =>
      getSecurityLevelValue(current[1]) > getSecurityLevelValue(highest[1])
        ? current
        : highest
    );
    try {
      const details = ciaContentService?.getComponentDetails(component, level);
      return readExpertise(details) ?? getDefaultExpertise(component, level);
    } catch (err) {
      logger.error(`Error getting expertise for ${component}`, err);
      return getDefaultExpertise(component, level);
    }
  }, [
    ciaContentService,
    availabilityLevel,
    integrityLevel,
    confidentialityLevel,
  ]);

  const components: Record<
    CIAComponent,
    { level: SecurityLevel; cost: { capex: number; opex: number } }
  > = {
    confidentiality: {
      level: confidentialityLevel,
      cost: costs.confidentialityCost,
    },
    integrity: { level: integrityLevel, cost: costs.integrityCost },
    availability: { level: availabilityLevel, cost: costs.availabilityCost },
  };

  return (
    <WidgetErrorBoundary widgetName="Cost Estimation">
      <WidgetContainer
        title={WIDGET_TITLES.COST_ESTIMATION || "Cost Estimation"}
        icon={WIDGET_ICONS.COST_ESTIMATION || "💰"}
        className={className}
        testId={testId}
        isLoading={isLoading}
        error={serviceError}
      >
        <div className="space-y-lg">
          <section aria-labelledby="cost-summary-heading">
            <h3 id="cost-summary-heading" className={WidgetClasses.subheading}>
              Cost Summary
            </h3>
            <div className={cn(WidgetClasses.card, "mb-sm")}>
              <p className={WidgetClasses.body}>Total Investment</p>
              <p
                className="text-title font-bold"
                data-testid={COST_ESTIMATION_WIDGET_IDS.label("total")}
              >
                {formatCurrency(costs.totalCost)}
              </p>
            </div>
            <div className={WidgetClasses.grid2Cols}>
              <KeyValuePair
                label="CAPEX (upfront)"
                value={formatCurrency(costs.totalCapex)}
                testId={COST_ESTIMATION_WIDGET_IDS.label("capex")}
              />
              <KeyValuePair
                label="OPEX (ongoing)"
                value={formatCurrency(costs.totalOpex)}
                testId={COST_ESTIMATION_WIDGET_IDS.label("opex")}
              />
            </div>
          </section>

          <section aria-labelledby="cost-components-heading">
            <h3 id="cost-components-heading" className={WidgetClasses.subheading}>
              Cost by Component
            </h3>
            <div className="space-y-sm">
              {CIA_COMPONENTS.map((component) => {
                const { level, cost } = components[component];
                return (
                  <CIAComponentCard
                    key={component}
                    component={component}
                    badge={
                      <SecurityLevelIndicator
                        level={level}
                        size="sm"
                        testId={LEVEL_TEST_IDS[component]}
                      />
                    }
                  >
                    <p className="text-body-lg font-semibold">
                      {formatCurrency(cost.capex + cost.opex)}
                    </p>
                  </CIAComponentCard>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="cost-effort-heading">
            <h3 id="cost-effort-heading" className={WidgetClasses.subheading}>
              Effort
            </h3>
            <div className={WidgetClasses.grid2Cols}>
              <KeyValuePair
                label="Complexity"
                value={
                  <>
                    {complexity}
                    <ProgressBar
                      className="mt-sm"
                      label="Implementation complexity"
                      value={getSecurityLevelValue(complexity) * 25}
                      valueText={complexity}
                    />
                  </>
                }
              />
              <KeyValuePair
                label="Personnel"
                value={
                  <>
                    {fte.total} FTE
                    <span className="block text-caption font-normal text-gray-600 dark:text-gray-400">
                      {fte.implementation} implementation, {fte.maintenance}{" "}
                      maintenance
                    </span>
                  </>
                }
              />
            </div>
          </section>

          <section aria-labelledby="cost-expertise-heading">
            <h3 id="cost-expertise-heading" className={WidgetClasses.subheading}>
              Expertise Needed
            </h3>
            <ul className={cn(WidgetClasses.body, "list-disc space-y-xs pl-5")}>
              {expertise.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
        </div>
      </WidgetContainer>
    </WidgetErrorBoundary>
  );
};

export default CostEstimationWidget;
