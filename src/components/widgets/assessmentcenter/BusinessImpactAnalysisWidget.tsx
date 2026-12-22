import React, { useMemo } from "react";
import { WIDGET_ICONS, WIDGET_TITLES } from "../../../constants/appConstants";
import {
  BUSINESS_IMPACT_TEST_IDS,
  BUSINESS_IMPACT_WIDGET_IDS,
} from "../../../constants/testIds";
import { getBusinessImpactIcon } from "../../../constants/uiConstants";
import {
  getBusinessBenefits,
  getImplementationConsiderations,
} from "../../../data/businessImpactNarratives";
import { useBusinessImpact } from "../../../hooks/useBusinessImpact";
import { useCIAContentService } from "../../../hooks/useCIAContentService";
import type { BusinessItem } from "../../../types/businessImpact";
import type { CIAComponent, SecurityLevel } from "../../../types/cia";
import type { BusinessImpactDetails } from "../../../types/cia-services";
import type { Tab } from "../../../types/tabs";
import type { BusinessImpactAnalysisWidgetProps } from "../../../types/widget-props";
import logger from "../../../utils/logger";
import {
  calculateBusinessImpactLevel,
  getHighestImpactArea,
  getImplementationComplexity,
} from "../../../utils/riskUtils";
import { getSecurityLevelValue } from "../../../utils/securityLevelUtils";
import { WidgetClasses, cn } from "../../../utils/tailwindClassHelpers";
import CIAComponentCard from "../../common/CIAComponentCard";
import KeyValuePair from "../../common/KeyValuePair";
import RiskLevelBadge from "../../common/RiskLevelBadge";
import SecurityLevelIndicator from "../../common/SecurityLevelIndicator";
import TabContainer from "../../common/TabContainer";
import WidgetContainer from "../../common/WidgetContainer";
import WidgetErrorBoundary from "../../common/WidgetErrorBoundary";

type ImpactCategory =
  | "financial"
  | "operational"
  | "reputational"
  | "regulatory";

/** The impact categories that matter most for each CIA component. */
const COMPONENT_CATEGORIES: Record<CIAComponent, readonly ImpactCategory[]> = {
  confidentiality: ["reputational", "regulatory"],
  integrity: ["financial", "operational"],
  availability: ["financial", "operational"],
};

interface ComponentImpactCardProps {
  component: CIAComponent;
  level: SecurityLevel;
  impact: BusinessImpactDetails;
  testId: string;
}

/**
 * Business impacts of one CIA component at its selected level.
 */
const ComponentImpactCard: React.FC<ComponentImpactCardProps> = ({
  component,
  level,
  impact,
  testId,
}) => (
  <CIAComponentCard
    component={component}
    badge={
      <SecurityLevelIndicator
        level={level}
        size="sm"
        testId={`${testId}-${component}-badge`}
      />
    }
  >
    <ul className="space-y-sm">
      {COMPONENT_CATEGORIES[component].map((category) => {
        const detail = impact[category];
        if (!detail) return null;
        return (
          <li
            key={category}
            className="business-impact-category-card"
            data-testid={BUSINESS_IMPACT_WIDGET_IDS.section(
              `impact-${component}-${category}`
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-xs">
              <h5 className="flex items-center gap-xs text-body font-medium text-gray-800 dark:text-gray-100">
                <span aria-hidden="true">{getBusinessImpactIcon(category)}</span>
                <span className="capitalize">{category}</span>
              </h5>
              {detail.riskLevel && (
                <RiskLevelBadge
                  risk={detail.riskLevel}
                  testId={`${testId}-${component}-${category}-risk`}
                />
              )}
            </div>
            <p className={cn(WidgetClasses.body, "business-impact-card-description")}>
              {detail.description || "No description available"}
            </p>
          </li>
        );
      })}
    </ul>
  </CIAComponentCard>
);

interface BusinessItemListProps {
  items: BusinessItem[];
  /** Singular item name used for test IDs */
  name: string;
  testId: string;
}

/**
 * Titled statements shown in the considerations and benefits tabs.
 */
const BusinessItemList: React.FC<BusinessItemListProps> = ({
  items,
  name,
  testId,
}) => (
  <ul className={WidgetClasses.grid2Cols} data-testid={testId}>
    {items.map((item, index) => (
      <li
        key={item.title}
        className={WidgetClasses.card}
        data-testid={BUSINESS_IMPACT_WIDGET_IDS.item(`${name}-${index}`)}
      >
        <h3 className={cn(WidgetClasses.subheading, "mb-xs flex items-center gap-xs")}>
          <span aria-hidden="true">{item.icon}</span>
          {item.title}
        </h3>
        <p className={WidgetClasses.body}>{item.description}</p>
      </li>
    ))}
  </ul>
);

/**
 * Business Impact Analysis Widget provides insights on security impacts
 *
 * ## Business Perspective
 *
 * This widget helps executives understand the business implications of
 * security measures across financial, operational, reputational and
 * regulatory dimensions, supporting risk-based decision making and
 * providing justification for security investments. 📊
 */
const BusinessImpactAnalysisWidget: React.FC<
  BusinessImpactAnalysisWidgetProps
> = ({
  availabilityLevel,
  integrityLevel,
  confidentialityLevel,
  className = "",
  testId = BUSINESS_IMPACT_TEST_IDS.BUSINESS_IMPACT_WIDGET,
}) => {
  const { ciaContentService, error, isLoading } = useCIAContentService();

  const protectionLevel = useMemo(() => {
    const levels = [
      availabilityLevel,
      integrityLevel,
      confidentialityLevel,
    ] as const;
    try {
      return (
        ciaContentService?.calculateBusinessImpactLevel?.(...levels) ??
        calculateBusinessImpactLevel(...levels)
      );
    } catch (err) {
      logger.error("Error calculating impact level", err);
      return calculateBusinessImpactLevel(...levels);
    }
  }, [
    ciaContentService,
    availabilityLevel,
    integrityLevel,
    confidentialityLevel,
  ]);

  const availabilityImpact = useBusinessImpact("availability", availabilityLevel);
  const integrityImpact = useBusinessImpact("integrity", integrityLevel);
  const confidentialityImpact = useBusinessImpact(
    "confidentiality",
    confidentialityLevel
  );

  const complexity = getImplementationComplexity(
    availabilityLevel,
    integrityLevel,
    confidentialityLevel
  );
  const highestImpactArea = getHighestImpactArea(
    availabilityImpact,
    integrityImpact,
    confidentialityImpact
  );
  const isUniform =
    availabilityLevel === integrityLevel &&
    integrityLevel === confidentialityLevel;
  const totalLevelValue =
    getSecurityLevelValue(availabilityLevel) +
    getSecurityLevelValue(integrityLevel) +
    getSecurityLevelValue(confidentialityLevel);

  const components: [CIAComponent, SecurityLevel, BusinessImpactDetails][] = [
    ["confidentiality", confidentialityLevel, confidentialityImpact],
    ["integrity", integrityLevel, integrityImpact],
    ["availability", availabilityLevel, availabilityImpact],
  ];

  const tabs: Tab[] = [
    {
      id: "considerations",
      label: "Considerations",
      content: (
        <BusinessItemList
          items={getImplementationConsiderations(totalLevelValue, complexity)}
          name="consideration"
          testId={BUSINESS_IMPACT_WIDGET_IDS.section("considerations")}
        />
      ),
      testId: BUSINESS_IMPACT_WIDGET_IDS.button("tab-considerations"),
    },
    {
      id: "benefits",
      label: "Business Benefits",
      content: (
        <BusinessItemList
          items={getBusinessBenefits(totalLevelValue)}
          name="benefit"
          testId={BUSINESS_IMPACT_WIDGET_IDS.section("benefits")}
        />
      ),
      testId: BUSINESS_IMPACT_WIDGET_IDS.button("tab-benefits"),
    },
  ];

  return (
    <WidgetErrorBoundary widgetName="Business Impact Analysis">
      <WidgetContainer
        title={
          WIDGET_TITLES.BUSINESS_IMPACT_ANALYSIS || "Business Impact Analysis"
        }
        icon={WIDGET_ICONS.BUSINESS_IMPACT_ANALYSIS || "💼"}
        className={className}
        testId={testId}
        isLoading={isLoading}
        error={error}
      >
        <div className="space-y-lg">
          <section
            aria-labelledby="business-impact-summary-heading"
            data-testid={BUSINESS_IMPACT_WIDGET_IDS.section("executive-summary")}
          >
            <h3 id="business-impact-summary-heading" className={WidgetClasses.subheading}>
              Executive Summary
            </h3>
            <p className={cn(WidgetClasses.body, "mb-sm")}>
              Your current security posture gives{" "}
              <strong>{protectionLevel.toLowerCase()}</strong> protection for
              business operations.{" "}
              {highestImpactArea === "minimal"
                ? "No business area currently shows a high risk."
                : `High risks remain in ${highestImpactArea} areas.`}
            </p>
            <div className="business-impact-summary-grid grid grid-cols-1 gap-sm @sm:grid-cols-3">
              <KeyValuePair
                label="Protection"
                value={protectionLevel}
                testId={`${testId}-overall-impact`}
              />
              <KeyValuePair
                label="Complexity"
                value={complexity}
                testId={`${testId}-implementation-complexity`}
              />
              <KeyValuePair
                label="Profile"
                value={isUniform ? "Balanced" : "Mixed"}
                testId={`${testId}-security-profile`}
              />
            </div>
          </section>

          <section aria-labelledby="business-impacts-heading">
            <h3 id="business-impacts-heading" className={WidgetClasses.subheading}>
              Business Impacts by Component
            </h3>
            <div className="space-y-sm">
              {components.map(([component, level, impact]) => (
                <ComponentImpactCard
                  key={component}
                  component={component}
                  level={level}
                  impact={impact}
                  testId={testId}
                />
              ))}
            </div>
          </section>

          <TabContainer
            tabs={tabs}
            initialTab="considerations"
            testId={`${testId}-tabs`}
          />
        </div>
      </WidgetContainer>
    </WidgetErrorBoundary>
  );
};

export default BusinessImpactAnalysisWidget;
