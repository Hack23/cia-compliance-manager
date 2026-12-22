import React, { useMemo, useState } from "react";
import { WIDGET_ICONS, WIDGET_TITLES } from "../../../constants/appConstants";
import { SECURITY_LEVEL_WIDGET_IDS } from "../../../constants/testIds";
import { useCIAContentService } from "../../../hooks/useCIAContentService";
import type { CIAComponent, SecurityLevel } from "../../../types/cia";
import type { CIADetails } from "../../../types/cia-services";
import type { SecurityLevelWidgetProps } from "../../../types/widget-props";
import { announceToScreenReader } from "../../../utils/accessibility";
import {
  CIA_COMPONENTS,
  CIA_COMPONENT_LABELS,
  getCIAColors,
} from "../../../utils/ciaColorUtils";
import logger from "../../../utils/logger";
import { WidgetClasses, cn } from "../../../utils/tailwindClassHelpers";
import Disclosure from "../../common/Disclosure";
import LoadingSkeleton from "../../common/LoadingSkeleton";
import SecurityLevelControl from "../../common/SecurityLevelControl";
import SecurityLevelIndicator from "../../common/SecurityLevelIndicator";
import WidgetContainer from "../../common/WidgetContainer";
import WidgetErrorBoundary from "../../common/WidgetErrorBoundary";

/** One-line meaning of every level, per CIA component. */
const LEVEL_SUMMARIES: Record<CIAComponent, Record<SecurityLevel, string>> = {
  availability: {
    None: "No uptime guarantees",
    Low: "~95% uptime, 24-48h recovery",
    Moderate: "~99% uptime, 4-8h recovery",
    High: "~99.9% uptime, 15-60min recovery",
    "Very High": "~99.99% uptime, <5min recovery",
  },
  integrity: {
    None: "No validation controls",
    Low: "Manual validation with basic checks",
    Moderate: "Automated validation with checks",
    High: "Cryptographic verification",
    "Very High": "Blockchain validation",
  },
  confidentiality: {
    None: "No access controls",
    Low: "Basic access control",
    Moderate: "RBAC with encryption",
    High: "E2E encryption with MFA",
    "Very High": "Zero-trust architecture",
  },
};

/** What each level means in general, shown in the level guide. */
const LEVEL_GUIDE: readonly [SecurityLevel, string][] = [
  ["None", "Minimal to no security controls"],
  ["Low", "Basic security controls"],
  ["Moderate", "Standard security controls"],
  ["High", "Advanced security controls"],
  ["Very High", "Maximum security controls"],
];

const FALLBACK_DETAILS: Partial<CIADetails> = {
  description: "No details available",
  technical: "No technical information available",
  businessImpact: "No business impact information available",
};

/**
 * Component-specific facts shown under the details text.
 */
function getDetailFacts(
  component: CIAComponent,
  details: Partial<CIADetails>
): [string, string][] {
  const facts: Record<CIAComponent, [string, string | undefined][]> = {
    availability: [
      ["Uptime", details.uptime || "N/A"],
      ["Recovery Time", details.rto || "N/A"],
    ],
    integrity: [["Validation Method", details.validationMethod]],
    confidentiality: [["Protection Method", details.protectionMethod]],
  };

  return facts[component].filter((fact): fact is [string, string] =>
    Boolean(fact[1])
  );
}

interface ComponentDetailsPanelProps {
  component: CIAComponent;
  level: SecurityLevel;
  details: Partial<CIADetails>;
}

/**
 * Description, technical, and business text for the selected component.
 */
const ComponentDetailsPanel: React.FC<ComponentDetailsPanelProps> = ({
  component,
  level,
  details,
}) => {
  const colors = getCIAColors(component);
  const texts: [string, string][] = [
    ["Description", details.description || "No description available"],
    [
      "Technical Implementation",
      details.technical || "No technical details available",
    ],
    [
      "Business Impact",
      details.businessImpact || "No business impact details available",
    ],
  ];

  return (
    <div
      className={cn(WidgetClasses.card, "security-level-details-card")}
      data-testid={`${component}-details-content`}
    >
      <div className="mb-sm flex flex-wrap items-center justify-between gap-sm">
        <h3
          className={cn("text-body font-semibold", colors.text)}
        >
          {CIA_COMPONENT_LABELS[component]} Details
        </h3>
        <SecurityLevelIndicator level={level} size="sm" />
      </div>

      <dl className="space-y-sm">
        {texts.map(([term, text]) => (
          <div key={term}>
            <dt className="text-caption font-semibold text-gray-800 dark:text-gray-200">
              {term}
            </dt>
            <dd className={WidgetClasses.body}>{text}</dd>
          </div>
        ))}
      </dl>

      <dl className="mt-sm grid grid-cols-2 gap-sm empty:hidden">
        {getDetailFacts(component, details).map(([term, value]) => (
          <div key={term} className={cn("rounded-md p-sm", colors.badge)}>
            <dt className={cn("text-caption font-medium", colors.text)}>
              {term}
            </dt>
            <dd className="text-body font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

/**
 * Widget for configuring CIA triad security levels
 *
 * ## Business Perspective
 *
 * This widget serves as the primary control center for security officers to
 * configure their organization's security posture across the CIA triad. It
 * provides clear descriptions of each security level to help users make
 * informed decisions about their security requirements. 🔒
 *
 * ## Security Perspective
 *
 * Enables fine-grained control over each CIA component, with detailed
 * explanations of security implications for each level. Helps security
 * teams implement appropriate controls based on organizational needs.
 *
 * ## Architecture Perspective
 *
 * Provides technical implementation details for each security level,
 * helping system architects understand what controls and mechanisms
 * need to be implemented to achieve the selected security levels.
 */
const SecurityLevelWidget: React.FC<SecurityLevelWidgetProps> = ({
  availabilityLevel,
  integrityLevel,
  confidentialityLevel,
  onAvailabilityChange,
  onIntegrityChange,
  onConfidentialityChange,
  className = "",
  testId = SECURITY_LEVEL_WIDGET_IDS.root,
}) => {
  const {
    ciaContentService,
    isLoading,
    error: serviceError,
  } = useCIAContentService();
  const [activeComponent, setActiveComponent] =
    useState<CIAComponent>("confidentiality");
  const [updatedComponent, setUpdatedComponent] = useState<CIAComponent | null>(
    null
  );

  const levels: Record<CIAComponent, SecurityLevel> = {
    availability: availabilityLevel,
    integrity: integrityLevel,
    confidentiality: confidentialityLevel,
  };
  const activeLevel = levels[activeComponent];

  const { details, error } = useMemo(() => {
    if (!ciaContentService) return { details: null, error: false };
    try {
      return {
        details:
          ciaContentService.getComponentDetails(activeComponent, activeLevel) ??
          FALLBACK_DETAILS,
        error: false,
      };
    } catch (err) {
      logger.error("Error loading component details", err);
      return { details: null, error: true };
    }
  }, [ciaContentService, activeComponent, activeLevel]);

  const handleLevelChange = (
    component: CIAComponent,
    level: SecurityLevel
  ): void => {
    const callbacks: Record<
      CIAComponent,
      ((level: SecurityLevel) => void) | undefined
    > = {
      availability: onAvailabilityChange,
      integrity: onIntegrityChange,
      confidentiality: onConfidentialityChange,
    };
    callbacks[component]?.(level);
    // Show what the new level means without requiring a second click.
    setActiveComponent(component);
    setUpdatedComponent(component);
    announceToScreenReader(
      `${CIA_COMPONENT_LABELS[component]} security level changed to ${level}`,
      "polite"
    );
  };

  return (
    <WidgetErrorBoundary widgetName="Security Level">
      <WidgetContainer
        title={WIDGET_TITLES.SECURITY_LEVEL}
        icon={WIDGET_ICONS.SECURITY_LEVEL}
        className={className}
        testId={testId}
      >
        <div className="space-y-md">
          <p className={WidgetClasses.body}>
            Set a level for each CIA component. Higher levels give stronger
            protection but need more resources.
          </p>

          {(error || serviceError) && (
            <p
              role="alert"
              className="rounded-md bg-red-50 p-md text-body text-error-dark dark:bg-red-900/20 dark:text-error-light"
            >
              Unable to load component details. Please try again later.
            </p>
          )}

          <div className="security-level-config-layout space-y-sm">
            {CIA_COMPONENTS.map((component) => (
              <SecurityLevelControl
                key={component}
                component={component}
                level={levels[component]}
                summary={LEVEL_SUMMARIES[component][levels[component]] ?? ""}
                isActive={activeComponent === component}
                isUpdated={updatedComponent === component}
                onChange={handleLevelChange}
                onViewDetails={setActiveComponent}
              />
            ))}
          </div>

          {isLoading && <LoadingSkeleton lines={3} />}

          <ComponentDetailsPanel
            component={activeComponent}
            level={activeLevel}
            details={details ?? {}}
          />

          <Disclosure title="What do the levels mean?">
            <dl className="space-y-sm">
              {LEVEL_GUIDE.map(([level, description]) => (
                <div key={level} className="flex items-center gap-sm">
                  <dt className="w-20 shrink-0">
                    <SecurityLevelIndicator level={level} size="sm" />
                  </dt>
                  <dd className={WidgetClasses.body}>{description}</dd>
                </div>
              ))}
            </dl>
          </Disclosure>
        </div>
      </WidgetContainer>
    </WidgetErrorBoundary>
  );
};

export default SecurityLevelWidget;
