import React, { useMemo, useCallback } from "react";
import { WIDGET_ICONS, WIDGET_TITLES } from "../../../constants/appConstants";
import { 
  AVAILABILITY_IMPACT_TEST_IDS, 
  AVAILABILITY_IMPACT_WIDGET_IDS,
  INTEGRITY_IMPACT_TEST_IDS,
  INTEGRITY_IMPACT_WIDGET_IDS,
  CONFIDENTIALITY_IMPACT_TEST_IDS,
  CONFIDENTIALITY_IMPACT_WIDGET_IDS,
} from "../../../constants/testIds";
import { 
  getDefaultSLAMetrics,
  getDefaultErrorRate,
  getDefaultValidationLevel,
  getDefaultPrivacyImpact,
} from "../../../data/ciaOptionsData";
import { useBusinessImpact, useComponentDetails } from "../../../hooks";
import { useCIAContentService } from "../../../hooks/useCIAContentService";
import type { CIAComponent, SecurityLevel } from "../../../types/cia";
import type { ImpactWidgetProps } from "../../../types/widget-props";
import { normalizeSecurityLevel } from "../../../utils/securityLevelUtils";
import { getCIAColors } from "../../../utils/ciaColorUtils";
import { WidgetClasses } from "../../../utils/tailwindClassHelpers";
import BusinessImpactSection from "../../common/BusinessImpactSection";
import MetricCard from "../../common/MetricCard";
import SecurityLevelBadge from "../../common/SecurityLevelBadge";
import WidgetContainer from "../../common/WidgetContainer";
import WidgetErrorBoundary from "../../common/WidgetErrorBoundary";
import WidgetSection from "../../common/WidgetSection";

/**
 * Configuration for each CIA component type
 * 
 * Defines component-specific settings such as titles and icons for
 * consistent rendering across all three impact widgets.
 *
 * **DESIGN SYSTEM**: Standardized config - no custom container/content classes.
 * All three CIA widgets use identical layout structure for balanced heights.
 */
interface ComponentConfig {
  titleKey: keyof typeof WIDGET_TITLES;
  iconKey: keyof typeof WIDGET_ICONS;
  defaultTitle: string;
  defaultIcon: string;
  categoryLabel: string;
  /** Function to generate security badge testId */
  getSecurityBadgeTestId: (effectiveTestId: string, widgetIds: typeof AVAILABILITY_IMPACT_WIDGET_IDS) => string;
}

/**
 * Retrieves the configuration used to render a specific CIA (Confidentiality, Integrity, Availability)
 * impact widget variant.
 *
 * Maps the provided {@link CIAComponent} to its corresponding {@link ComponentConfig}, which includes
 * titles, icons, and test ID helpers for the widget UI.
 *
 * @param component - The CIA component type to configure. Supported values are
 * `"availability"`, `"integrity"`, and `"confidentiality"`. Any other value will cause an error
 * to be thrown to preserve exhaustive type checking.
 * @returns A {@link ComponentConfig} object containing the display settings for
 * the specified CIA component.
 *
 * @example
 * ```ts
 * // Get configuration for the availability impact widget
 * const availabilityConfig = getComponentConfig("availability");
 *
 * console.log(availabilityConfig.defaultTitle);
 * // → "Availability Impact Analysis"
 *
 * // Use the test ID helper to build a badge test ID
 * const badgeTestId = availabilityConfig.getSecurityBadgeTestId(
 *   "availability-impact",
 *   AVAILABILITY_IMPACT_WIDGET_IDS
 * );
 * ```
 */
const getComponentConfig = (component: CIAComponent): ComponentConfig => {
  switch (component) {
    case "availability":
      return {
        titleKey: "AVAILABILITY_IMPACT",
        iconKey: "AVAILABILITY_IMPACT",
        defaultTitle: "Availability Impact Analysis",
        defaultIcon: "⏱️",
        categoryLabel: "Availability",
        getSecurityBadgeTestId: (_effectiveTestId, widgetIds) => widgetIds.label("security-level"),
      };
    case "integrity":
      return {
        titleKey: "INTEGRITY_IMPACT",
        iconKey: "INTEGRITY_IMPACT",
        defaultTitle: "Integrity Impact Analysis",
        defaultIcon: "✓",
        categoryLabel: "Integrity",
        getSecurityBadgeTestId: (_effectiveTestId, widgetIds) => widgetIds.label("security-badge"),
      };
    case "confidentiality":
      return {
        titleKey: "CONFIDENTIALITY_IMPACT",
        iconKey: "CONFIDENTIALITY_IMPACT",
        defaultTitle: "Confidentiality Impact Analysis",
        defaultIcon: "🔒",
        categoryLabel: "Confidentiality",
        getSecurityBadgeTestId: (_effectiveTestId, widgetIds) => widgetIds.label("security-badge"),
      };
    default: {
      const exhaustiveCheck: never = component;
      throw new Error(`Unsupported CIA component in ImpactWidget: ${String(exhaustiveCheck)}`);
    }
  }
};

/**
 * Resolves test ID configuration for a given CIA component.
 *
 * Maps the logical CIA component (`availability`, `integrity`, or `confidentiality`)
 * to the corresponding test ID prefix and widget-specific test ID constants.
 * This ensures that all impact widgets use a consistent and centrally managed
 * set of test IDs for automated testing and QA tooling.
 *
 * @param component - The CIA component type for which test IDs should be resolved.
 * @returns An object containing:
 * - `prefix`: The base test ID prefix for the selected CIA component.
 * - `widgetIds`: The collection of widget-specific test ID constants associated
 *   with the selected CIA component.
 *
 * @example
 * ```ts
 * // Get test ID configuration for the availability impact widget
 * const { prefix, widgetIds } = getTestIds("availability");
 *
 * // Example usage when building a test ID for the security level badge
 * const securityBadgeTestId = `${prefix}${widgetIds.SECURITY_LEVEL_BADGE}`;
 * ```
 */
const getTestIds = (component: CIAComponent) => {
  switch (component) {
    case "availability":
      return {
        prefix: AVAILABILITY_IMPACT_TEST_IDS.AVAILABILITY_IMPACT_PREFIX,
        widgetIds: AVAILABILITY_IMPACT_WIDGET_IDS,
      };
    case "integrity":
      return {
        prefix: INTEGRITY_IMPACT_TEST_IDS.INTEGRITY_IMPACT_PREFIX,
        widgetIds: INTEGRITY_IMPACT_WIDGET_IDS,
      };
    case "confidentiality":
      return {
        prefix: CONFIDENTIALITY_IMPACT_TEST_IDS.CONFIDENTIALITY_IMPACT_PREFIX,
        widgetIds: CONFIDENTIALITY_IMPACT_WIDGET_IDS,
      };
    default: {
      const exhaustiveCheck: never = component;
      throw new Error(`Unsupported CIA component in getTestIds: ${String(exhaustiveCheck)}`);
    }
  }
};

/**
 * Shared widget component for displaying CIA component impact analysis
 * 
 * ## Business Perspective
 * 
 * This widget provides a unified interface for displaying the business impact
 * of security levels across all CIA triad components (Availability, Integrity,
 * Confidentiality). It helps stakeholders understand the practical implications
 * of their security choices through metrics, business impact analysis, and
 * technical details. 📊
 */
const ImpactWidget = React.memo<ImpactWidgetProps>(({
  component,
  level,
  className = "",
  testId,
  showExtendedDetails = false,
  onError,
}) => {
  const config = useMemo(() => getComponentConfig(component), [component]);
  const testIds = useMemo(() => getTestIds(component), [component]);
  const effectiveTestId = testId || testIds.prefix;
  const colors = getCIAColors(component);

  const effectiveLevel = useMemo(() => 
    normalizeSecurityLevel(level || "Moderate"), 
    [level]
  );

  const { ciaContentService, error, isLoading } = useCIAContentService();

  const handleError = useCallback((err: Error) => {
    if (onError) {
      onError(err);
    }
  }, [onError]);

  React.useEffect(() => {
    if (error) {
      handleError(error);
    }
  }, [error, handleError]);

  const details = useComponentDetails(component, effectiveLevel);
  const businessImpact = useBusinessImpact(component, effectiveLevel);

  const recommendations = useMemo(() => {
    if (!showExtendedDetails || !ciaContentService) return [];
    
    try {
      return ciaContentService.getRecommendations(component, effectiveLevel) || [];
    } catch (err) {
      console.error(`Error getting ${component} recommendations:`, err);
      return [];
    }
  }, [showExtendedDetails, ciaContentService, component, effectiveLevel]);

  const metrics = useMemo(() => {
    switch (component) {
      case "availability": {
        const defaultMetrics = getDefaultSLAMetrics(effectiveLevel);
        return {
          type: "availability" as const,
          data: {
            uptime: details?.uptime || defaultMetrics.uptime,
            rto: details?.rto || defaultMetrics.rto,
            rpo: details?.rpo || defaultMetrics.rpo,
            mttr: details?.mttr || defaultMetrics.mttr,
            sla: details?.sla || defaultMetrics.sla,
          },
        };
      }
      case "integrity":
        return {
          type: "integrity" as const,
          data: {
            validationLevel: details?.validationLevel || getDefaultValidationLevel(effectiveLevel),
            errorRate: details?.errorRate || getDefaultErrorRate(effectiveLevel),
          },
        };
      case "confidentiality": {
        let dataClassification: string;
        if (ciaContentService) {
          try {
            dataClassification = ciaContentService.getInformationSensitivity(effectiveLevel);
          } catch {
            dataClassification = `${effectiveLevel} Classification`;
          }
        } else {
          dataClassification = `${effectiveLevel} Classification`;
        }

        return {
          type: "confidentiality" as const,
          data: {
            dataClassification,
            privacyImpact: details?.privacyImpact || getDefaultPrivacyImpact(effectiveLevel),
          },
        };
      }
      default: {
        const exhaustiveCheck: never = component;
        throw new Error(`Unsupported CIA component in metrics calculation: ${String(exhaustiveCheck)}`);
      }
    }
  }, [component, effectiveLevel, details, ciaContentService]);

  return (
    <WidgetErrorBoundary widgetName={`${config.categoryLabel} Impact`}>
      <WidgetContainer
        title={WIDGET_TITLES[config.titleKey] || config.defaultTitle}
        icon={WIDGET_ICONS[config.iconKey] || config.defaultIcon}
        className={className}
        testId={effectiveTestId}
        isLoading={isLoading}
        error={error}
      >
        <div className="space-y-lg">
          <div>
            <div className="mb-xs flex flex-wrap items-center justify-between gap-sm">
              <h3 className="text-body font-semibold text-gray-800 dark:text-gray-100"
              >
                Business Impact
              </h3>
              <SecurityLevelBadge
                category={config.categoryLabel}
                level={effectiveLevel}
                colorClass={colors.badge}
                textClass={colors.text}
                testId={config.getSecurityBadgeTestId(effectiveTestId, testIds.widgetIds)}
              />
            </div>
            {businessImpact && (
              <BusinessImpactSection
                impact={businessImpact}
                component={component}
                testId={testIds.widgetIds.section("business-impact")}
              />
            )}
          </div>

          {/* Component-specific metrics */}
          {metrics.type === "availability" && (
            <WidgetSection
              title="SLA Metrics"
              icon="⏱️"
              testId={testIds.widgetIds.section("sla-metrics")}
            >
              <div className="grid grid-cols-1 gap-sm @xs:grid-cols-2">
                <MetricCard
                  label="Uptime Target"
                  value={metrics.data.uptime}
                  description="Expected system availability"
                  testId={testIds.widgetIds.label("uptime")}
                />
                <MetricCard
                  label="Recovery Time Objective"
                  value={metrics.data.rto}
                  description="Time to restore service"
                  testId={testIds.widgetIds.label("rto")}
                />
                <MetricCard
                  label="Recovery Point Objective"
                  value={metrics.data.rpo}
                  description="Maximum data loss allowed"
                  testId={testIds.widgetIds.label("rpo")}
                />
                <MetricCard
                  label="Service Level Agreement"
                  value={metrics.data.sla}
                  description="Support coverage period"
                  testId={testIds.widgetIds.label("sla")}
                />
              </div>
            </WidgetSection>
          )}

          {metrics.type === "integrity" && (
            <WidgetSection
              title="Data Integrity Metrics"
              icon="📊"
              testId={testIds.widgetIds.section("metrics")}
            >
              <div className="grid grid-cols-1 gap-sm @xs:grid-cols-2">
                <MetricCard
                  label="Data Validation Controls"
                  value={metrics.data.validationLevel}
                  testId={testIds.widgetIds.label("validation")}
                />
                <MetricCard
                  label="Acceptable Error Rate"
                  value={metrics.data.errorRate}
                  testId={testIds.widgetIds.label("error-rate")}
                />
              </div>
            </WidgetSection>
          )}

          {metrics.type === "confidentiality" && (
            <>
              <WidgetSection
                title="Data Protection"
                icon="📊"
                testId={testIds.widgetIds.section("data-protection")}
              >
                <MetricCard
                  label="Data Classification"
                  value={metrics.data.dataClassification}
                  description="Level of data sensitivity"
                  testId={testIds.widgetIds.label("classification")}
                />
              </WidgetSection>

              <WidgetSection
                title="Privacy Impact"
                icon="🔒"
                testId={testIds.widgetIds.section("privacy-impact")}
              >
                <p
                  className="text-body-lg font-semibold"
                  data-testid={testIds.widgetIds.label("privacy")}
                >
                  {metrics.data.privacyImpact}
                </p>
              </WidgetSection>
            </>
          )}

          {/* 
            Recommendations (visible only for integrity when showExtendedDetails is true)
            Note: Only IntegrityImpactWidget supports recommendations in the original implementation.
            This maintains backward compatibility with the existing API.
          */}
          {showExtendedDetails && component === "integrity" && recommendations.length > 0 && (
            <div>
              <h3 className={WidgetClasses.subheading}>Recommendations</h3>
              <ul className="list-disc space-y-xs pl-5">
                {recommendations.map((rec, index) => (
                  <li
                    key={index}
                    className={WidgetClasses.body}
                  >
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </WidgetContainer>
    </WidgetErrorBoundary>
  );
});

ImpactWidget.displayName = "ImpactWidget";

export default ImpactWidget;
