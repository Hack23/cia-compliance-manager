import React from "react";
import type { CIAComponent, SecurityLevel } from "../../../types/cia";
import type { ImplementationGuidancePanelProps } from "../../../types/componentPropExports";
import { CIA_COMPONENTS, CIA_COMPONENT_LABELS } from "../../../utils/ciaColorUtils";
import { WidgetClasses, cn } from "../../../utils/tailwindClassHelpers";
import CIAComponentCard from "../../common/CIAComponentCard";

const GETTING_STARTED = [
  "Begin with a thorough assessment of your current security controls",
  "Prioritize implementations based on risk exposure and business impact",
  "Implement controls gradually, starting with foundational elements",
  "Document your implementation process and security configurations",
  "Test and validate controls after implementation",
] as const;

const CHALLENGES = [
  "Balancing security with usability and performance",
  "Maintaining consistent controls across different environments",
  "Integration with existing systems and applications",
  "Building security expertise and awareness across teams",
  "Allocating sufficient resources for ongoing maintenance",
] as const;

/** Position of each component's guide in the `implementationGuides` prop. */
const GUIDE_INDEX: Record<CIAComponent, number> = {
  availability: 0,
  integrity: 1,
  confidentiality: 2,
};

const DEFAULT_DESCRIPTIONS: Record<CIAComponent, string> = {
  availability: "Focus on systems uptime and recovery capabilities.",
  integrity: "Focus on data accuracy and validation mechanisms.",
  confidentiality: "Focus on data protection and access controls.",
};

/**
 * ImplementationGuidancePanel component - displays implementation tips and guidance
 * 
 * ## Business Perspective
 * 
 * Provides actionable implementation guidance to security teams, helping them
 * understand effort requirements and common challenges for each CIA component.
 * Improves implementation success rates and resource planning. 🎯
 * 
 * ## Technical Perspective
 * 
 * Extracted from SecurityResourcesWidget to improve maintainability and reduce file size.
 * Provides component-specific implementation guidance for the CIA triad with compact
 * spacing and progressive disclosure patterns.
 * 
 * @component
 * 
 * @example
 * ```tsx
 * <ImplementationGuidancePanel
 *   implementationGuides={guides}
 *   availabilityLevel="High"
 *   integrityLevel="Moderate"
 *   confidentialityLevel="High"
 * />
 * ```
 */
const ImplementationGuidancePanel: React.FC<ImplementationGuidancePanelProps> = ({
  implementationGuides,
  availabilityLevel,
  integrityLevel,
  confidentialityLevel,
  className = "",
  testId = "implementation-guidance-panel",
}) => {
  const levels: Record<CIAComponent, SecurityLevel> = {
    availability: availabilityLevel,
    integrity: integrityLevel,
    confidentiality: confidentialityLevel,
  };

  return (
    <div className={cn("space-y-sm", className)} data-testid={testId}>
      <h3 className={WidgetClasses.subheading}>Implementation Tips</h3>

      <div className={WidgetClasses.card}>
        <h4 className="mb-xs text-body font-semibold">
          Getting Started with Implementation
        </h4>
        <ol className={cn(WidgetClasses.body, "list-decimal space-y-xs pl-5")}>
          {GETTING_STARTED.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      {CIA_COMPONENTS.map((component) => {
        const guide = implementationGuides[GUIDE_INDEX[component]];
        if (!guide) return null;
        return (
          <CIAComponentCard
            key={component}
            component={component}
            title={`${CIA_COMPONENT_LABELS[component]} (${levels[component]})`}
          >
            <p className={cn(WidgetClasses.body, "mb-sm")}>
              {guide.description || DEFAULT_DESCRIPTIONS[component]}
            </p>
            <dl className="space-y-xs text-body">
              <div className="flex gap-xs">
                <dt className="font-semibold">Expertise:</dt>
                <dd>{guide.expertiseLevel || "Standard"}</dd>
              </div>
              <div className="flex gap-xs">
                <dt className="font-semibold">Effort:</dt>
                <dd>{guide.developmentEffort || "Medium"}</dd>
              </div>
            </dl>
          </CIAComponentCard>
        );
      })}

      <div className={WidgetClasses.card}>
        <h4 className="mb-xs text-body font-semibold">
          Common Implementation Challenges
        </h4>
        <ul className={cn(WidgetClasses.body, "list-disc space-y-xs pl-5")}>
          {CHALLENGES.map((challenge) => (
            <li key={challenge}>{challenge}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ImplementationGuidancePanel;
