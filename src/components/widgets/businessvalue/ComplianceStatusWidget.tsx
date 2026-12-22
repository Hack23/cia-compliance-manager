import React, { useMemo, useState } from "react";
import { WIDGET_ICONS, WIDGET_TITLES } from "../../../constants/appConstants";
import { COMPLIANCE_TEST_IDS } from "../../../constants/testIds";
import { useComplianceService } from "../../../hooks/useComplianceService";
import type { CIAComponent, SecurityLevel } from "../../../types/cia";
import type { ComplianceStatusDetails } from "../../../types/compliance";
import type { ComplianceStatusWidgetProps } from "../../../types/widget-props";
import { CIA_COMPONENTS, CIA_COMPONENT_LABELS } from "../../../utils/ciaColorUtils";
import logger from "../../../utils/logger";
import { getSecurityLevelValue } from "../../../utils/securityLevelUtils";
import { WidgetClasses, cn } from "../../../utils/tailwindClassHelpers";
import ProgressBar from "../../common/ProgressBar";
import StatusBadge from "../../common/StatusBadge";
import WidgetContainer from "../../common/WidgetContainer";
import WidgetErrorBoundary from "../../common/WidgetErrorBoundary";

/** Required levels used when the service does not provide them. */
const DEFAULT_REQUIRED_LEVELS: Record<
  string,
  Record<CIAComponent, SecurityLevel> | undefined
> = {
  "PCI DSS": { availability: "High", integrity: "High", confidentiality: "High" },
  HIPAA: { availability: "High", integrity: "High", confidentiality: "High" },
  GDPR: { availability: "Moderate", integrity: "High", confidentiality: "High" },
};

/** Framework groups in display order, with their colors and test IDs. */
const FRAMEWORK_GROUPS = [
  {
    key: "compliantFrameworks",
    title: "Compliant",
    icon: "✓",
    itemPrefix: COMPLIANCE_TEST_IDS.FRAMEWORK_ITEM_PREFIX,
    listTestId: COMPLIANCE_TEST_IDS.COMPLIANT_FRAMEWORKS_LIST,
    classes:
      "border-green-300 bg-green-50 text-green-800 hover:bg-green-100 dark:border-green-700 dark:bg-green-900/20 dark:text-green-300 dark:hover:bg-green-900/40",
  },
  {
    key: "partiallyCompliantFrameworks",
    title: "Partial",
    icon: "⚠",
    itemPrefix: `${COMPLIANCE_TEST_IDS.FRAMEWORK_ITEM_PREFIX}-partial`,
    listTestId: COMPLIANCE_TEST_IDS.PARTIALLY_COMPLIANT_FRAMEWORKS_LIST,
    classes:
      "border-yellow-300 bg-yellow-50 text-yellow-800 hover:bg-yellow-100 dark:border-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-300 dark:hover:bg-yellow-900/40",
  },
  {
    key: "nonCompliantFrameworks",
    title: "Non-Compliant",
    icon: "✗",
    itemPrefix: `${COMPLIANCE_TEST_IDS.FRAMEWORK_ITEM_PREFIX}-non`,
    listTestId: COMPLIANCE_TEST_IDS.NON_COMPLIANT_FRAMEWORKS_LIST,
    classes:
      "border-red-300 bg-red-50 text-red-800 hover:bg-red-100 dark:border-red-700 dark:bg-red-900/20 dark:text-red-300 dark:hover:bg-red-900/40",
  },
] as const;

interface ScoreRating {
  status: "success" | "warning" | "error";
  label: string;
  tips: readonly [string, string];
}

/**
 * Rate a compliance score and suggest what to do next.
 */
function getScoreRating(score: number): ScoreRating {
  if (score >= 80) {
    return {
      status: "success",
      label: "On track",
      tips: [
        "Maintain strong posture with regular reviews",
        "Prepare for upcoming regulatory changes",
      ],
    };
  }
  if (score >= 50) {
    return {
      status: "warning",
      label: "Needs work",
      tips: [
        "Address specific gaps in partial frameworks",
        "Implement regular compliance monitoring",
      ],
    };
  }
  return {
    status: "error",
    label: "At risk",
    tips: [
      "Focus on foundational security controls",
      "Prioritize controls that satisfy several frameworks",
    ],
  };
}

/**
 * Run a service call, logging failures and returning null instead.
 */
function tryService<T>(description: string, call: () => T): T | null {
  try {
    return call();
  } catch (err) {
    logger.error(`Error getting ${description}`, err);
    return null;
  }
}

interface FrameworkAnalysisProps {
  framework: string;
  levels: Record<CIAComponent, SecurityLevel>;
  getRequiredLevel: (component: CIAComponent) => SecurityLevel;
  /** Steps that close the gaps, or null when no analysis is available */
  gaps: string[] | null;
}

/**
 * Selected versus required levels for one framework, with its gaps.
 */
const FrameworkAnalysis: React.FC<FrameworkAnalysisProps> = ({
  framework,
  levels,
  getRequiredLevel,
  gaps,
}) => (
  <div className={WidgetClasses.card}>
    <h3 className={WidgetClasses.subheading}>{framework} Analysis</h3>
    <table className="w-full text-left text-body">
      <thead className="text-caption text-gray-600 dark:text-gray-400">
        <tr>
          <th scope="col" className="py-xs font-medium">Component</th>
          <th scope="col" className="py-xs font-medium">Selected</th>
          <th scope="col" className="py-xs font-medium">Required</th>
        </tr>
      </thead>
      <tbody>
        {CIA_COMPONENTS.map((component) => {
          const requiredLevel = getRequiredLevel(component);
          const isMet =
            getSecurityLevelValue(levels[component]) >=
            getSecurityLevelValue(requiredLevel);
          return (
            <tr key={component} className="border-t">
              <th scope="row" className="py-xs font-medium">
                {CIA_COMPONENT_LABELS[component]}
              </th>
              <td
                className={cn(
                  "py-xs font-semibold",
                  isMet
                    ? "text-success-dark dark:text-success-light"
                    : "text-error-dark dark:text-error-light"
                )}
              >
                <span aria-hidden="true">{isMet ? "✓" : "✗"}</span>{" "}
                {levels[component]}
                <span className="sr-only">
                  {isMet ? " (requirement met)" : " (below requirement)"}
                </span>
              </td>
              <td className="py-xs">{requiredLevel}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
    {gaps === null && (
      <p className={cn(WidgetClasses.body, "mt-sm")}>
        No gap analysis available
      </p>
    )}
    {gaps !== null && gaps.length > 0 && (
      <>
        <h4 className="mt-sm text-body font-semibold">How to close the gaps</h4>
        <ul className={cn(WidgetClasses.body, "list-disc space-y-xs pl-5")}>
          {gaps.map((gap, index) => (
            <li key={`${gap}-${index}`}>{gap}</li>
          ))}
        </ul>
      </>
    )}
  </div>
);

/**
 * ComplianceStatusWidget displays status of compliance with various frameworks
 *
 * ## Business Perspective
 *
 * This widget helps executives and compliance officers understand how their
 * security controls align with regulatory requirements and industry standards.
 * It helps organizations identify compliance gaps and prioritize security
 * investments to meet their regulatory obligations. 📋
 */
const ComplianceStatusWidget: React.FC<ComplianceStatusWidgetProps> = ({
  availabilityLevel,
  integrityLevel,
  confidentialityLevel,
  className = "",
  testId = COMPLIANCE_TEST_IDS.WIDGET,
}) => {
  const {
    complianceService,
    error: serviceError,
    isLoading,
  } = useComplianceService();
  const [activeFramework, setActiveFramework] = useState<string | null>(null);

  const levels: Record<CIAComponent, SecurityLevel> = {
    availability: availabilityLevel,
    integrity: integrityLevel,
    confidentiality: confidentialityLevel,
  };

  const { complianceStatus, statusText } = useMemo((): {
    complianceStatus: ComplianceStatusDetails | null;
    statusText: string;
  } => {
    const selected = [
      availabilityLevel,
      integrityLevel,
      confidentialityLevel,
    ] as const;
    const status = complianceService
      ? tryService("compliance status", () =>
          complianceService.getComplianceStatus(...selected)
        )
      : null;
    const text =
      status && complianceService
        ? tryService("compliance status text", () =>
            complianceService.getComplianceStatusText?.(...selected)
          )
        : null;
    return {
      complianceStatus: status,
      statusText:
        text || status?.status || "Unable to determine compliance status",
    };
  }, [
    complianceService,
    availabilityLevel,
    integrityLevel,
    confidentialityLevel,
  ]);

  const gaps = useMemo((): string[] | null => {
    if (!complianceService || !activeFramework) return null;
    const analysis = tryService("gap analysis", () =>
      complianceService.getComplianceGapAnalysis(
        availabilityLevel,
        integrityLevel,
        confidentialityLevel,
        activeFramework
      )
    );
    if (!analysis) return null;
    // The table already shows which levels fall short, so list what to do.
    return (analysis.gaps ?? []).flatMap((gap) =>
      typeof gap === "string" ? gap : (gap.recommendations ?? [])
    );
  }, [
    complianceService,
    activeFramework,
    availabilityLevel,
    integrityLevel,
    confidentialityLevel,
  ]);

  const getRequiredLevel = (
    framework: string,
    component: CIAComponent
  ): SecurityLevel =>
    tryService(`required level for ${framework}`, () =>
      complianceService?.getFrameworkRequiredLevel?.(framework, component)
    ) ??
    DEFAULT_REQUIRED_LEVELS[framework]?.[component] ??
    "Moderate";

  const score = complianceStatus?.complianceScore ?? 0;
  const rating = getScoreRating(score);

  return (
    <WidgetErrorBoundary widgetName="Compliance Status">
      <WidgetContainer
        title={WIDGET_TITLES.COMPLIANCE_STATUS || "Compliance Status"}
        icon={WIDGET_ICONS.COMPLIANCE_STATUS || "📋"}
        className={className}
        testId={testId}
        isLoading={isLoading}
        error={serviceError}
      >
        <div className="space-y-lg">
          <div className={WidgetClasses.card}>
            <p className="mb-sm text-body-lg font-semibold">{statusText}</p>
            <div className="mb-sm flex items-center justify-between gap-sm">
              <span
                className="text-title font-bold"
                data-testid={COMPLIANCE_TEST_IDS.COMPLIANCE_SCORE}
              >
                {score}%
              </span>
              <StatusBadge
                status={rating.status}
                testId={COMPLIANCE_TEST_IDS.COMPLIANCE_STATUS_BADGE}
              >
                {rating.label}
              </StatusBadge>
            </div>
            <ProgressBar
              label="Compliance score"
              value={score}
              variant={rating.status}
              testId={COMPLIANCE_TEST_IDS.COMPLIANCE_SCORE_BAR}
            />
          </div>

          {complianceStatus && (
            <section aria-labelledby="compliance-frameworks-heading">
              <h3
                id="compliance-frameworks-heading"
                className={WidgetClasses.subheading}
              >
                Frameworks
              </h3>
              <p className={cn(WidgetClasses.body, "mb-sm")}>
                Select a framework to compare your levels with what it requires.
              </p>
              <div className="space-y-md">
                {FRAMEWORK_GROUPS.map((group) => {
                  const frameworks = complianceStatus[group.key] ?? [];
                  if (frameworks.length === 0) return null;
                  return (
                    <div key={group.key}>
                      <h4 className="mb-xs text-body font-semibold">
                        <span aria-hidden="true">{group.icon}</span>{" "}
                        {group.title}
                      </h4>
                      <div
                        className="flex flex-wrap gap-sm"
                        data-testid={group.listTestId}
                      >
                        {frameworks.map((framework, index) => (
                          <button
                            type="button"
                            key={framework}
                            aria-pressed={activeFramework === framework}
                            onClick={() =>
                              setActiveFramework((current) =>
                                current === framework ? null : framework
                              )
                            }
                            className={cn(
                              "min-h-11 rounded-md border px-md text-body font-medium transition-colors",
                              "aria-pressed:ring-2 aria-pressed:ring-current",
                              group.classes
                            )}
                            data-testid={`${group.itemPrefix}-${index}`}
                          >
                            {framework}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <div aria-live="polite">
            {activeFramework && (
              <FrameworkAnalysis
                framework={activeFramework}
                levels={levels}
                getRequiredLevel={(component) =>
                  getRequiredLevel(activeFramework, component)
                }
                gaps={gaps}
              />
            )}
          </div>

          <section aria-labelledby="compliance-tips-heading">
            <h3 id="compliance-tips-heading" className={WidgetClasses.subheading}>
              Compliance Tips
            </h3>
            <ul className={cn(WidgetClasses.body, "list-disc space-y-xs pl-5")}>
              {rating.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>
        </div>
      </WidgetContainer>
    </WidgetErrorBoundary>
  );
};

export default ComplianceStatusWidget;
