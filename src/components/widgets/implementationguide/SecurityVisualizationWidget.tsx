import React from "react";
import { WIDGET_ICONS, WIDGET_TITLES } from "../../../constants/appConstants";
import { SECURITY_VISUALIZATION_WIDGET_IDS } from "../../../constants/testIds";
import { useSecurityMetricsService } from "../../../hooks/useSecurityMetricsService";
import type { CIAComponent, SecurityLevel } from "../../../types/cia";
import type { SecurityVisualizationWidgetProps } from "../../../types/widget-props";
import { CIA_COMPONENTS, CIA_COMPONENT_LABELS } from "../../../utils/ciaColorUtils";
import { calculateRiskScore, getOverallRiskLevel } from "../../../utils/riskUtils";
import {
  getSecurityLevelValue,
  normalizeSecurityLevel,
} from "../../../utils/securityLevelUtils";
import { WidgetClasses, cn } from "../../../utils/tailwindClassHelpers";
import RadarChart from "../../charts/RadarChart";
import CIAComponentCard from "../../common/CIAComponentCard";
import ProgressBar from "../../common/ProgressBar";
import RiskLevelBadge from "../../common/RiskLevelBadge";
import SecurityLevelIndicator from "../../common/SecurityLevelIndicator";
import WidgetContainer from "../../common/WidgetContainer";
import WidgetErrorBoundary from "../../common/WidgetErrorBoundary";

/** Advice for components whose level value is below `minimum`. */
const RECOMMENDATIONS: Record<CIAComponent, { minimum: number; text: string }> = {
  confidentiality: {
    minimum: 2,
    text: "Strengthen access controls and data protection to improve confidentiality.",
  },
  integrity: {
    minimum: 3,
    text: "Enhance data validation mechanisms and change management to improve integrity.",
  },
  availability: {
    minimum: 2,
    text: "Consider improving availability controls to ensure business continuity.",
  },
};

interface RecommendationsProps {
  levels: Record<CIAComponent, SecurityLevel>;
}

/**
 * Next steps for weak components, or confirmation of a strong, even profile.
 */
const Recommendations: React.FC<RecommendationsProps> = ({ levels }) => {
  const weakComponents = CIA_COMPONENTS.filter(
    (component) =>
      getSecurityLevelValue(levels[component]) < RECOMMENDATIONS[component].minimum
  );
  const isStrongAndBalanced =
    new Set(Object.values(levels)).size === 1 && weakComponents.length === 0;

  if (isStrongAndBalanced) {
    return (
      <p
        className="rounded-md bg-green-50 p-md text-body text-green-800 dark:bg-green-900/20 dark:text-green-300"
        data-testid={SECURITY_VISUALIZATION_WIDGET_IDS.section("balanced-recommendation")}
      >
        Your security posture is well-balanced with strong controls across all
        CIA components.
      </p>
    );
  }
  if (weakComponents.length === 0) return null;

  return (
    <section
      aria-labelledby="visualization-recommendations-heading"
      data-testid={SECURITY_VISUALIZATION_WIDGET_IDS.section("recommendations")}
    >
      <h3 id="visualization-recommendations-heading" className={WidgetClasses.subheading}>
        Suggested Improvements
      </h3>
      <ul className={cn(WidgetClasses.body, "list-disc space-y-xs pl-5")}>
        {weakComponents.map((component) => (
          <li key={component}>{RECOMMENDATIONS[component].text}</li>
        ))}
      </ul>
    </section>
  );
};

/**
 * SecurityVisualizationWidget displays security metrics in visual form
 *
 * ## Business Perspective
 *
 * This widget helps stakeholders visualize the current security posture
 * and understand the relationship between security controls and risk levels.
 * It provides at-a-glance metrics and visual indicators to support
 * decision-making around security investments. 📊
 */
const SecurityVisualizationWidget: React.FC<
  SecurityVisualizationWidgetProps
> = ({
  availabilityLevel,
  integrityLevel,
  confidentialityLevel,
  className = "",
  testId = SECURITY_VISUALIZATION_WIDGET_IDS.root,
}) => {
  const { error, isLoading } = useSecurityMetricsService();

  const levels: Record<CIAComponent, SecurityLevel> = {
    confidentiality: normalizeSecurityLevel(confidentialityLevel),
    integrity: normalizeSecurityLevel(integrityLevel),
    availability: normalizeSecurityLevel(availabilityLevel),
  };
  const securityScore = calculateRiskScore(
    levels.availability,
    levels.integrity,
    levels.confidentiality
  );
  const riskLevel = getOverallRiskLevel(
    levels.availability,
    levels.integrity,
    levels.confidentiality
  );

  return (
    <WidgetErrorBoundary widgetName="Security Visualization">
      <WidgetContainer
        title={WIDGET_TITLES.SECURITY_VISUALIZATION || "Security Visualization"}
        icon={WIDGET_ICONS.SECURITY_VISUALIZATION || "📊"}
        className={className}
        testId={testId}
        isLoading={isLoading}
        error={error}
      >
        <div className="space-y-lg">
          <section aria-labelledby="security-posture-heading">
            <h3 id="security-posture-heading" className={WidgetClasses.subheading}>
              Security Posture
            </h3>
            <div className={WidgetClasses.card}>
              <div className="mb-sm flex flex-wrap items-end justify-between gap-sm">
                <div>
                  <p className={WidgetClasses.body}>Security Score</p>
                  <p className="text-title font-bold">
                    <span
                      data-testid={SECURITY_VISUALIZATION_WIDGET_IDS.value("security-score")}
                    >
                      {securityScore}
                    </span>
                    <span className="text-body font-normal text-gray-600 dark:text-gray-400">
                      {" "}
                      / 100
                    </span>
                  </p>
                </div>
                <RiskLevelBadge
                  risk={riskLevel}
                  testId={SECURITY_VISUALIZATION_WIDGET_IDS.label("risk-level")}
                />
              </div>
              <ProgressBar
                label="Security score"
                value={securityScore}
                testId={SECURITY_VISUALIZATION_WIDGET_IDS.section("security-score-bar")}
              />
              <p className={cn(WidgetClasses.body, "mt-sm text-caption")}>
                A higher score means stronger controls and lower business risk.
              </p>
            </div>
          </section>

          <RadarChart
            availabilityLevel={availabilityLevel}
            integrityLevel={integrityLevel}
            confidentialityLevel={confidentialityLevel}
            testId={`${testId}-radar-chart`}
          />

          <section aria-labelledby="component-levels-heading">
            <h3 id="component-levels-heading" className={WidgetClasses.subheading}>
              Component Levels
            </h3>
            <div className="space-y-sm">
              {CIA_COMPONENTS.map((component) => (
                <CIAComponentCard
                  key={component}
                  component={component}
                  badge={
                    <SecurityLevelIndicator
                      level={levels[component]}
                      size="sm"
                      testId={`${component}-level-indicator`}
                    />
                  }
                  testId={SECURITY_VISUALIZATION_WIDGET_IDS.section(`${component}-component`)}
                >
                  <ProgressBar
                    label={`${CIA_COMPONENT_LABELS[component]} level`}
                    value={getSecurityLevelValue(levels[component]) * 25}
                    valueText={levels[component]}
                    variant={component}
                    testId={SECURITY_VISUALIZATION_WIDGET_IDS.section(`${component}-gauge`)}
                  />
                </CIAComponentCard>
              ))}
            </div>
          </section>

          <Recommendations levels={levels} />
        </div>
      </WidgetContainer>
    </WidgetErrorBoundary>
  );
};

export default SecurityVisualizationWidget;
