import React from "react";
import {
  SECURITY_SUMMARY_TEST_IDS,
  SECURITY_SUMMARY_WIDGET_IDS,
} from "../../../constants/testIds";
import type { CIAComponent, SecurityLevel } from "../../../types/cia";
import type { StatusType } from "../../../types/common/StatusTypes";
import { CIA_COMPONENTS } from "../../../utils/ciaColorUtils";
import { getRiskLevelFromSecurityLevel } from "../../../utils/securityLevelUtils";
import { WidgetClasses } from "../../../utils/tailwindClassHelpers";
import RadarChart from "../../charts/RadarChart";
import CIAComponentCard from "../../common/CIAComponentCard";
import KeyValuePair from "../../common/KeyValuePair";
import SecurityLevelIndicator from "../../common/SecurityLevelIndicator";
import StatusBadge from "../../common/StatusBadge";

const CARD_TEST_IDS: Record<CIAComponent, string> = {
  confidentiality: SECURITY_SUMMARY_TEST_IDS.CONFIDENTIALITY_CARD,
  integrity: SECURITY_SUMMARY_TEST_IDS.INTEGRITY_CARD,
  availability: SECURITY_SUMMARY_TEST_IDS.AVAILABILITY_CARD,
};

/**
 * Props for SecurityOverviewTab component
 */
export interface SecurityOverviewTabProps {
  availabilityLevel: SecurityLevel;
  integrityLevel: SecurityLevel;
  confidentialityLevel: SecurityLevel;
  implementationComplexity: string;
  businessMaturityLevel: string;
  securityScore: number;
  complianceScore?: number;
  testId: string;
  getStatusVariant: (level: string) => StatusType;
}

/**
 * Overview tab component for SecuritySummaryWidget
 * Displays security profile radar chart and key metrics
 */
export const SecurityOverviewTab: React.FC<SecurityOverviewTabProps> = ({
  availabilityLevel,
  integrityLevel,
  confidentialityLevel,
  implementationComplexity,
  businessMaturityLevel,
  securityScore,
  complianceScore,
  testId,
  getStatusVariant,
}) => {
  const levels: Record<CIAComponent, SecurityLevel> = {
    confidentiality: confidentialityLevel,
    integrity: integrityLevel,
    availability: availabilityLevel,
  };

  return (
    <div
      data-testid={testId || SECURITY_SUMMARY_WIDGET_IDS.section("content-overview")}
      className="space-y-lg"
    >
      <section>
        <h3 className={WidgetClasses.subheading}>Security Profile</h3>
        <div className="security-summary-radar-frame">
          <RadarChart
            availabilityLevel={availabilityLevel}
            integrityLevel={integrityLevel}
            confidentialityLevel={confidentialityLevel}
            testId={`${testId}-radar-chart`}
          />
        </div>
      </section>

      <section>
        <h3 className={WidgetClasses.subheading}>Security Components</h3>
        <div className="space-y-sm">
          {CIA_COMPONENTS.map((component) => (
            <CIAComponentCard
              key={component}
              component={component}
              badge={
                <div className="flex flex-wrap gap-xs">
                  <SecurityLevelIndicator level={levels[component]} size="sm" />
                  <StatusBadge status={getStatusVariant(levels[component])} size="sm">
                    {getRiskLevelFromSecurityLevel(levels[component])}
                  </StatusBadge>
                </div>
              }
              testId={CARD_TEST_IDS[component]}
            />
          ))}
        </div>
      </section>

      <section>
        <h3 className={WidgetClasses.subheading}>Key Metrics</h3>
        <div className={WidgetClasses.grid3Cols}>
          <KeyValuePair label="Complexity" value={implementationComplexity} />
          <KeyValuePair label="Maturity" value={businessMaturityLevel} />
          <KeyValuePair
            label={complianceScore === undefined ? "Security score" : "Compliance"}
            value={`${complianceScore ?? securityScore}%`}
          />
        </div>
      </section>
    </div>
  );
};
