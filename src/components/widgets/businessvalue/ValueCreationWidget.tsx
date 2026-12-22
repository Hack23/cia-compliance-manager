import React, { useMemo, useState } from "react";
import { WIDGET_ICONS, WIDGET_TITLES } from "../../../constants/appConstants";
import { VALUE_CREATION_WIDGET_IDS } from "../../../constants/testIds";
import { getDefaultValueStatements } from "../../../data/componentFallbacks";
import { useCIAContentService } from "../../../hooks/useCIAContentService";
import type { CIAComponent, SecurityLevel } from "../../../types/cia";
import type { ValueCreationWidgetProps } from "../../../types/widget-props";
import { calculateROIEstimate } from "../../../utils/businessValueUtils";
import { CIA_COMPONENTS } from "../../../utils/ciaColorUtils";
import logger from "../../../utils/logger";
import { calculateBusinessImpactLevel } from "../../../utils/riskUtils";
import { WidgetClasses, cn } from "../../../utils/tailwindClassHelpers";
import { hasMethod, isNullish } from "../../../utils/typeGuards";
import CIAComponentCard from "../../common/CIAComponentCard";
import Disclosure from "../../common/Disclosure";
import KeyValuePair from "../../common/KeyValuePair";
import SecurityLevelIndicator from "../../common/SecurityLevelIndicator";
import WidgetContainer from "../../common/WidgetContainer";
import WidgetErrorBoundary from "../../common/WidgetErrorBoundary";

/**
 * Interface for business value metric
 */
interface BusinessValueMetric {
  category: string;
  value: string;
  description: string;
  icon?: string;
}

type SectionId = "summary" | "components" | "business-case";

interface OverallLevelInfo {
  level: SecurityLevel;
  /** Position from 1 (weakest) to 5 */
  score: number;
  summary: string;
}

/** Metric definitions; each value is `base` scaled by the overall score. */
const METRIC_DEFINITIONS = [
  {
    category: "Trust Enhancement",
    base: 95,
    icon: "🤝",
    description: "Increased customer and partner trust in your business",
  },
  {
    category: "Operational Efficiency",
    base: 40,
    icon: "⚙️",
    description: "Improved operational efficiency through reliable systems",
  },
  {
    category: "Innovation Enablement",
    base: 70,
    icon: "💡",
    description: "Enhanced ability to launch new digital initiatives",
  },
  {
    category: "Decision Quality",
    base: 60,
    icon: "📊",
    description: "Better business decisions through reliable data",
  },
  {
    category: "Competitive Advantage",
    base: 50,
    icon: "🏆",
    description: "Market differentiation through security capabilities",
  },
  {
    category: "Risk Reduction",
    base: 80,
    icon: "🛡️",
    description: "Reduced likelihood of business disruptions",
  },
] as const;

const MODERATE_LEVEL: OverallLevelInfo = {
  level: "Moderate",
  score: 3,
  summary:
    "Balanced security investments deliver operational stability, data reliability, and reasonable protection that enable business growth.",
};

/** Keyed by the result of `calculateBusinessImpactLevel`. */
const OVERALL_LEVELS: Record<string, OverallLevelInfo | undefined> = {
  Minimal: {
    level: "None",
    score: 1,
    summary:
      "Minimal security investments provide basic operational capabilities but limited business value.",
  },
  Low: {
    level: "Low",
    score: 2,
    summary:
      "Basic security controls enable fundamental business operations with modest protection against common threats.",
  },
  Moderate: MODERATE_LEVEL,
  High: {
    level: "High",
    score: 4,
    summary:
      "Strategic security investments create significant business value through enhanced reliability, data integrity, and protected information assets.",
  },
  "Very High": {
    level: "Very High",
    score: 5,
    summary:
      "Premium security investments establish market-leading capabilities and competitive advantages through exceptional reliability, data quality, and information protection.",
  },
};

/**
 * Estimated value metrics, scaled by the overall security score (1-5).
 */
function getDefaultValueMetrics(score: number): BusinessValueMetric[] {
  return METRIC_DEFINITIONS.map(({ base, ...metric }) => ({
    ...metric,
    value: `${Math.min(95, Math.max(5, Math.round(base * (0.3 + score * 0.2))))}%`,
  }));
}

/**
 * Call an optional service method, returning undefined when it is missing or
 * fails so the caller can use its default.
 */
function callService(
  service: unknown,
  method: string,
  ...args: unknown[]
): unknown {
  if (isNullish(service) || !hasMethod(service, method)) return undefined;
  try {
    const methods = service as unknown as Record<
      string,
      (...input: unknown[]) => unknown
    >;
    return methods[method](...args);
  } catch (err) {
    logger.error(`Error calling ${method}`, err);
    return undefined;
  }
}

/**
 * Display value creation information for chosen security levels
 *
 * ## Business Perspective
 *
 * This widget helps stakeholders understand the business value created
 * by security investments, articulating benefits beyond just risk reduction.
 * It provides clear value statements that can be used in business cases and
 * executive communications. 💰
 */
const ValueCreationWidget: React.FC<ValueCreationWidgetProps> = ({
  availabilityLevel,
  integrityLevel,
  confidentialityLevel,
  className = "",
  testId = VALUE_CREATION_WIDGET_IDS.root,
}) => {
  const { ciaContentService, error, isLoading } = useCIAContentService();
  const [expandedSection, setExpandedSection] = useState<SectionId | null>(
    "summary"
  );

  const levels: Record<CIAComponent, SecurityLevel> = {
    availability: availabilityLevel,
    integrity: integrityLevel,
    confidentiality: confidentialityLevel,
  };
  const overallLevel = calculateBusinessImpactLevel(
    availabilityLevel,
    integrityLevel,
    confidentialityLevel
  );
  const overall = OVERALL_LEVELS[overallLevel] ?? MODERATE_LEVEL;
  const roiEstimate = calculateROIEstimate(
    availabilityLevel,
    integrityLevel,
    confidentialityLevel
  );

  const { valueMetrics, summary } = useMemo(() => {
    const args = [availabilityLevel, integrityLevel, confidentialityLevel];
    const metrics = callService(
      ciaContentService,
      "getBusinessValueMetrics",
      ...args
    );
    const text = callService(
      ciaContentService,
      "getBusinessValueSummary",
      ...args
    );
    return {
      valueMetrics:
        Array.isArray(metrics) && metrics.length > 0
          ? (metrics as BusinessValueMetric[])
          : getDefaultValueMetrics(overall.score),
      summary: typeof text === "string" && text ? text : overall.summary,
    };
  }, [
    ciaContentService,
    availabilityLevel,
    integrityLevel,
    confidentialityLevel,
    overall,
  ]);

  const getValueStatements = (component: CIAComponent): string[] => {
    const statements = callService(
      ciaContentService,
      "getComponentValueStatements",
      component,
      levels[component]
    );
    return Array.isArray(statements) && statements.length > 0
      ? (statements as string[])
      : getDefaultValueStatements(component, levels[component]);
  };

  const businessCase: [string, string][] = [
    [
      "Executive Summary",
      `Our ${overallLevel.toLowerCase()} security investment strategy delivers business value through improved operational reliability, data integrity, and information protection.`,
    ],
    [
      "Financial Value",
      `Our security investments have an estimated ROI of ${roiEstimate.value}, from risk reduction, operational improvements, and business enablement.`,
    ],
    [
      "Strategic Value",
      "Beyond direct financial returns, our security program creates strategic value by enabling digital initiatives, protecting our brand, and building customer trust.",
    ],
  ];

  const getSectionProps = (
    id: SectionId
  ): { expanded: boolean; onToggle: (expanded: boolean) => void } => ({
    expanded: expandedSection === id,
    onToggle: (expanded) => setExpandedSection(expanded ? id : null),
  });

  return (
    <WidgetErrorBoundary widgetName="Value Creation">
      <WidgetContainer
        title={WIDGET_TITLES.VALUE_CREATION || "Value Creation"}
        icon={WIDGET_ICONS.VALUE_CREATION || "💰"}
        className={className}
        testId={testId}
        isLoading={isLoading}
        error={error}
      >
        <div className="space-y-sm">
          <div className={WidgetClasses.grid2Cols}>
            <KeyValuePair
              label="Estimated ROI"
              value={
                <>
                  {roiEstimate.value}
                  <span className="block text-caption font-normal text-gray-600 dark:text-gray-400">
                    {roiEstimate.description}
                  </span>
                </>
              }
            />
            <KeyValuePair
              label="Overall Security Level"
              value={<SecurityLevelIndicator level={overall.level} />}
            />
          </div>

          <Disclosure title="Value Overview" icon="📊" {...getSectionProps("summary")}>
            <p
              className={cn(WidgetClasses.body, "mb-md")}
              data-testid={VALUE_CREATION_WIDGET_IDS.label("summary")}
            >
              {summary}
            </p>
            <dl className="space-y-sm">
              {valueMetrics.map((metric) => (
                <div
                  key={metric.category}
                  className="flex items-start justify-between gap-md"
                >
                  <dt className="text-body font-medium">
                    <span aria-hidden="true">{metric.icon || "📈"}</span>{" "}
                    {metric.category}
                    <span className="block text-caption font-normal text-gray-600 dark:text-gray-400">
                      {metric.description}
                    </span>
                  </dt>
                  <dd className="text-body-lg font-bold">{metric.value}</dd>
                </div>
              ))}
            </dl>
          </Disclosure>

          <Disclosure
            title="Component Business Value"
            icon="🔐"
            {...getSectionProps("components")}
          >
            <div className="space-y-sm">
              {CIA_COMPONENTS.map((component) => (
                <CIAComponentCard
                  key={component}
                  component={component}
                  badge={
                    <SecurityLevelIndicator level={levels[component]} size="sm" />
                  }
                >
                  <ul className={cn(WidgetClasses.body, "list-disc space-y-xs pl-5")}>
                    {getValueStatements(component).map((statement, index) => (
                      <li
                        key={statement}
                        data-testid={`${component}-value-item-${index}`}
                      >
                        {statement}
                      </li>
                    ))}
                  </ul>
                </CIAComponentCard>
              ))}
            </div>
          </Disclosure>

          <Disclosure
            title="Investment Business Case"
            icon="💼"
            {...getSectionProps("business-case")}
          >
            <dl className="space-y-md">
              {businessCase.map(([title, text]) => (
                <div key={title}>
                  <dt className="text-body font-semibold">{title}</dt>
                  <dd className={WidgetClasses.body}>{text}</dd>
                </div>
              ))}
            </dl>
          </Disclosure>
        </div>
      </WidgetContainer>
    </WidgetErrorBoundary>
  );
};

export default ValueCreationWidget;
