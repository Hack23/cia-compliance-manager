import React from "react";
import { WIDGET_ICONS, WIDGET_TITLES } from "../../../constants/appConstants";
import { TECHNICAL_DETAILS_WIDGET_IDS } from "../../../constants/testIds";
import { useCIAContentService } from "../../../hooks/useCIAContentService";
import { useTechnicalDetailsData } from "../../../hooks/useTechnicalDetailsData";
import { TechnicalDetailsWidgetProps } from "../../../types/widget-props";
import { Tab } from "../../../types/tabs";
import { CIA_COMPONENT_ICONS } from "../../../constants/uiConstants";
import type { CIAComponent, SecurityLevel } from "../../../types/cia";
import { CIA_COMPONENTS, CIA_COMPONENT_LABELS } from "../../../utils/ciaColorUtils";
import { WidgetClasses, cn } from "../../../utils/tailwindClassHelpers";
import WidgetContainer from "../../common/WidgetContainer";
import WidgetErrorBoundary from "../../common/WidgetErrorBoundary";
import TabContainer from "../../common/TabContainer";
import { CIAComponentDetails } from "./CIAComponentDetails";

/** General advice shown below the component tabs. */
const IMPLEMENTATION_NOTES = [
  "Implement these technical controls in a layered approach, starting with foundational controls.",
  "Regular testing and validation are required to ensure controls are functioning as intended.",
  "Consider integrating with existing security infrastructure to maximize effectiveness.",
  "Document all implementation details and maintain up-to-date configuration records.",
] as const;

/**
 * Widget that displays detailed technical implementation requirements
 *
 * ## Business Perspective
 *
 * This widget provides technical teams with specific implementation details
 * for achieving the selected security levels. It helps bridge the gap between
 * security requirements and technical implementation by providing concrete
 * guidance on controls, configurations, and technologies. 🛠️
 */
const TechnicalDetailsWidget: React.FC<TechnicalDetailsWidgetProps> = ({
  availabilityLevel,
  integrityLevel,
  confidentialityLevel,
  className = "",
  testId = TECHNICAL_DETAILS_WIDGET_IDS.root,
}) => {
  const { ciaContentService, error, isLoading } = useCIAContentService();

  const {
    confidentialityDetails,
    integrityDetails,
    availabilityDetails,
    getTechnicalDescription,
    getTechnicalRequirements,
    getTechnologies,
    getConfigurations,
    getExpertiseRequired,
  } = useTechnicalDetailsData(
    availabilityLevel,
    integrityLevel,
    confidentialityLevel,
    ciaContentService
  );

  const selections: Record<
    CIAComponent,
    { level: SecurityLevel; details: unknown }
  > = {
    confidentiality: {
      level: confidentialityLevel,
      details: confidentialityDetails,
    },
    integrity: { level: integrityLevel, details: integrityDetails },
    availability: { level: availabilityLevel, details: availabilityDetails },
  };

  const tabs: Tab[] = CIA_COMPONENTS.map((component) => ({
    id: component,
    label: CIA_COMPONENT_LABELS[component],
    icon: <span aria-hidden="true">{CIA_COMPONENT_ICONS[component]}</span>,
    content: (
      <CIAComponentDetails
        component={component}
        level={selections[component].level}
        details={selections[component].details}
        testId={testId}
        getTechnicalDescription={getTechnicalDescription}
        getTechnicalRequirements={getTechnicalRequirements}
        getTechnologies={getTechnologies}
        getConfigurations={getConfigurations}
        getExpertiseRequired={getExpertiseRequired}
      />
    ),
    testId: TECHNICAL_DETAILS_WIDGET_IDS.button(`${component}-tab`),
  }));

  return (
    <WidgetErrorBoundary widgetName="Technical Details">
      <WidgetContainer
        title={
          WIDGET_TITLES.TECHNICAL_DETAILS || "Technical Implementation Details"
        }
        icon={WIDGET_ICONS.TECHNICAL_DETAILS || "🛠️"}
        className={className}
        testId={testId}
        isLoading={isLoading}
        error={error}
      >
        <div className="space-y-lg">
          <p className={WidgetClasses.body}>
            What to build for each selected security level.
          </p>

          <TabContainer
            tabs={tabs}
            initialTab="confidentiality"
            testId={`${testId}-tabs`}
          />

          <section
            aria-labelledby="implementation-notes-heading"
            className={WidgetClasses.card}
          >
            <h3
              id="implementation-notes-heading"
              className={WidgetClasses.subheading}
            >
              Implementation Notes
            </h3>
            <ul className={cn(WidgetClasses.body, "list-disc space-y-xs pl-5")}>
              {IMPLEMENTATION_NOTES.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>
        </div>
      </WidgetContainer>
    </WidgetErrorBoundary>
  );
};

export default TechnicalDetailsWidget;
