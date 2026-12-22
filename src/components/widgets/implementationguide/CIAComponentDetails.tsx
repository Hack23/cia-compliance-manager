import React from "react";
import { TECHNICAL_DETAILS_WIDGET_IDS } from "../../../constants/testIds";
import type { CIAComponent, SecurityLevel } from "../../../types/cia";
import {
  CIA_COMPONENT_LABELS,
  getCIAColors,
} from "../../../utils/ciaColorUtils";
import { getPersonnelRequirements } from "../../../utils/resourceUtils";
import { getImplementationComplexity } from "../../../utils/riskUtils";
import { getSecurityLevelValue } from "../../../utils/securityLevelUtils";
import { WidgetClasses, cn } from "../../../utils/tailwindClassHelpers";
import CIAComponentCard from "../../common/CIAComponentCard";
import Disclosure from "../../common/Disclosure";
import ProgressBar from "../../common/ProgressBar";
import SecurityLevelIndicator from "../../common/SecurityLevelIndicator";

/**
 * Props for CIAComponentDetails component
 */
export interface CIAComponentDetailsProps {
  component: CIAComponent;
  level: SecurityLevel;
  details: unknown;
  testId: string;
  getTechnicalDescription: (component: CIAComponent, level: SecurityLevel) => string;
  getTechnicalRequirements: (component: CIAComponent, level: SecurityLevel) => string[];
  getTechnologies: (component: CIAComponent, level: SecurityLevel) => string;
  getConfigurations: (component: CIAComponent, level: SecurityLevel) => string;
  getExpertiseRequired: (component: CIAComponent, level: SecurityLevel) => string[];
}

/**
 * Read a string property from loosely typed service data.
 */
function getText(source: unknown, property: string, fallback: string): string {
  if (typeof source !== "object" || source === null) return fallback;
  const value = (source as Record<string, unknown>)[property];
  return typeof value === "string" ? value : fallback;
}

/**
 * Technical details for one CIA component: what to build, how complex it is,
 * and, on request, the technologies, configurations, and expertise needed.
 */
export const CIAComponentDetails: React.FC<CIAComponentDetailsProps> = ({
  component,
  level,
  details,
  testId,
  getTechnicalDescription,
  getTechnicalRequirements,
  getTechnologies,
  getConfigurations,
  getExpertiseRequired,
}) => {
  const colors = getCIAColors(component);
  const label = CIA_COMPONENT_LABELS[component];
  const complexity = getImplementationComplexity(level, level, level);
  const requirements = getTechnicalRequirements(component, level);

  return (
    <div
      className="space-y-md"
      data-testid={TECHNICAL_DETAILS_WIDGET_IDS.section(component)}
    >
      <CIAComponentCard
        component={component}
        title={`${label} Controls`}
        headingLevel="h3"
        badge={
          <SecurityLevelIndicator
            level={level}
            size="sm"
            testId={`${testId}-${component}-badge`}
          />
        }
        testId={TECHNICAL_DETAILS_WIDGET_IDS.header()}
      >
        <p
          className="text-body text-gray-700 dark:text-gray-300"
          data-testid={TECHNICAL_DETAILS_WIDGET_IDS.label("description")}
        >
          {getText(details, "technical", getTechnicalDescription(component, level))}
        </p>

        <dl className="mt-md grid grid-cols-1 gap-md @sm:grid-cols-2">
          <div
            data-testid={TECHNICAL_DETAILS_WIDGET_IDS.label("development-effort")}
          >
            <dt className={cn("text-caption font-semibold", colors.text)}>
              Implementation Complexity
            </dt>
            <dd className="mt-xs text-body font-medium">
              {complexity}
              <ProgressBar
                className="mt-xs"
                label="Implementation complexity"
                value={getSecurityLevelValue(level) * 25}
                valueText={complexity}
                variant={component}
              />
            </dd>
          </div>
          <div
            data-testid={TECHNICAL_DETAILS_WIDGET_IDS.label("maintenance-level")}
          >
            <dt className={cn("text-caption font-semibold", colors.text)}>
              Estimated Staffing
            </dt>
            <dd className="mt-xs text-body font-medium">
              {getPersonnelRequirements(level)}
            </dd>
          </div>
        </dl>
      </CIAComponentCard>

      <section
        aria-labelledby={`${testId}-${component}-requirements`}
        className={WidgetClasses.card}
      >
        <h3
          id={`${testId}-${component}-requirements`}
          className={WidgetClasses.subheading}
          data-testid={TECHNICAL_DETAILS_WIDGET_IDS.header("implementation")}
        >
          Implementation Requirements
        </h3>
        <ul
          className={cn(WidgetClasses.body, "list-disc space-y-xs pl-5")}
          data-testid={TECHNICAL_DETAILS_WIDGET_IDS.list("implementation-steps")}
        >
          {requirements.map((requirement, index) => (
            <li
              key={requirement}
              data-testid={TECHNICAL_DETAILS_WIDGET_IDS.item(`requirement-${index}`)}
            >
              {requirement}
            </li>
          ))}
        </ul>
      </section>

      <Disclosure
        title="Advanced Details"
        buttonTestId={`${testId}-${component}-toggle-advanced`}
      >
        <dl className="space-y-md">
          <div>
            <dt className="text-body font-semibold">Technologies</dt>
            <dd className={WidgetClasses.body}>
              {getText(details, "technologies", getTechnologies(component, level))}
            </dd>
          </div>
          <div>
            <dt className="text-body font-semibold">Configurations</dt>
            <dd className={WidgetClasses.body}>
              {getText(details, "configurations", getConfigurations(component, level))}
            </dd>
          </div>
          <div>
            <dt className="text-body font-semibold">Expertise Required</dt>
            <dd>
              <ul
                className={cn(WidgetClasses.body, "list-disc space-y-xs pl-5")}
                data-testid={TECHNICAL_DETAILS_WIDGET_IDS.list("required-expertise")}
              >
                {getExpertiseRequired(component, level).map((expertise) => (
                  <li key={expertise}>{expertise}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </Disclosure>
    </div>
  );
};
