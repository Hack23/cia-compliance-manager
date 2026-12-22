import React from "react";
import { SECURITY_SUMMARY_WIDGET_IDS } from "../../../constants/testIds";
import type { CIAComponent, SecurityLevel } from "../../../types/cia";
import { CIA_COMPONENTS, CIA_COMPONENT_LABELS } from "../../../utils/ciaColorUtils";
import { getImplementationDescription } from "../../../utils/implementationUtils";
import { WidgetClasses, cn } from "../../../utils/tailwindClassHelpers";
import CIAComponentCard from "../../common/CIAComponentCard";
import KeyValuePair from "../../common/KeyValuePair";
import ProgressBar, { type ProgressBarVariant } from "../../common/ProgressBar";
import SecurityLevelIndicator from "../../common/SecurityLevelIndicator";

/**
 * Props for SecurityImplementationTab component
 */
export interface SecurityImplementationTabProps {
  availabilityLevel: SecurityLevel;
  integrityLevel: SecurityLevel;
  confidentialityLevel: SecurityLevel;
  implementationComplexity: string;
  testId: string;
  implementationTime: string;
  requiredResources: string;
}

interface ComplexityInfo {
  value: number;
  variant: ProgressBarVariant;
  description: string;
}

const VERY_HIGH_COMPLEXITY: ComplexityInfo = {
  value: 100,
  variant: "error",
  description: "Comprehensive security framework requiring extensive resources",
};

const COMPLEXITY_INFO: Record<string, ComplexityInfo | undefined> = {
  Low: {
    value: 25,
    variant: "success",
    description: "Basic security controls with straightforward implementation",
  },
  Moderate: {
    value: 50,
    variant: "info",
    description: "Standard security measures with moderate implementation effort",
  },
  High: {
    value: 75,
    variant: "warning",
    description:
      "Advanced security controls requiring significant implementation effort",
  },
};

/** Planning advice that applies to every configuration. */
const CONSIDERATIONS: readonly [string, readonly string[]][] = [
  [
    "Success Factors",
    [
      "Executive sponsorship and support",
      "Clear security requirements definition",
      "Adequate resource allocation",
      "Proper testing and validation",
      "Staff training and awareness",
    ],
  ],
  [
    "Key Challenges",
    [
      "Balancing security with usability",
      "Integration with existing systems",
      "Managing scope and expectations",
      "Maintaining consistent controls",
      "Securing necessary expertise",
    ],
  ],
];

/**
 * Implementation tab component for SecuritySummaryWidget
 * Displays implementation requirements, timeline, resources, and considerations
 */
export const SecurityImplementationTab: React.FC<
  SecurityImplementationTabProps
> = ({
  availabilityLevel,
  integrityLevel,
  confidentialityLevel,
  implementationComplexity,
  testId,
  implementationTime,
  requiredResources,
}) => {
  const complexity =
    COMPLEXITY_INFO[implementationComplexity] ?? VERY_HIGH_COMPLEXITY;
  const levels: Record<CIAComponent, SecurityLevel> = {
    confidentiality: confidentialityLevel,
    integrity: integrityLevel,
    availability: availabilityLevel,
  };

  return (
    <div
      data-testid={
        testId || SECURITY_SUMMARY_WIDGET_IDS.section("content-implementation")
      }
      className="space-y-lg"
    >
      <section>
        <h3 className={WidgetClasses.subheading}>Implementation Overview</h3>
        <div className={cn(WidgetClasses.card, "mb-sm")}>
          <div className="mb-xs flex items-center justify-between gap-sm text-body">
            <span>Complexity</span>
            <span className="font-semibold">{implementationComplexity}</span>
          </div>
          <ProgressBar
            label="Complexity"
            value={complexity.value}
            valueText={implementationComplexity}
            variant={complexity.variant}
          />
          <p className={cn(WidgetClasses.body, "mt-sm")}>
            {complexity.description}
          </p>
        </div>
        <div className={WidgetClasses.grid2Cols}>
          <KeyValuePair label="Estimated Time" value={implementationTime} />
          <KeyValuePair label="Required Resources" value={requiredResources} />
        </div>
      </section>

      <section>
        <h3 className={WidgetClasses.subheading}>What Each Component Needs</h3>
        <div className="space-y-sm">
          {CIA_COMPONENTS.map((component) => (
            <CIAComponentCard
              key={component}
              component={component}
              title={`${CIA_COMPONENT_LABELS[component]} Implementation`}
              badge={
                <SecurityLevelIndicator level={levels[component]} size="sm" />
              }
            >
              <p className={WidgetClasses.body}>
                {getImplementationDescription(component, levels[component])}
              </p>
            </CIAComponentCard>
          ))}
        </div>
      </section>

      <section>
        <h3 className={WidgetClasses.subheading}>Considerations</h3>
        <div className={WidgetClasses.grid2Cols}>
          {CONSIDERATIONS.map(([title, items]) => (
            <div key={title} className={WidgetClasses.card}>
              <h4 className="mb-xs text-body font-semibold">{title}</h4>
              <ul className={cn(WidgetClasses.body, "list-disc space-y-xs pl-5")}>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
