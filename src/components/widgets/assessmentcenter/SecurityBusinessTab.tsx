import React from "react";
import { SECURITY_SUMMARY_WIDGET_IDS } from "../../../constants/testIds";
import { formatCurrency } from "../../../utils/formatUtils";
import { WidgetClasses } from "../../../utils/tailwindClassHelpers";
import KeyValuePair from "../../common/KeyValuePair";

/**
 * Props for SecurityBusinessTab component
 */
export interface SecurityBusinessTabProps {
  businessMaturityLevel: string;
  costDetails: {
    totalCapex: number;
    totalOpex: number;
    totalCost: number;
  };
  testId: string;
  roiEstimate: string;
}

/**
 * Business Value tab component for SecuritySummaryWidget
 * Displays business impact, ROI, costs, and business enablement
 */
export const SecurityBusinessTab: React.FC<SecurityBusinessTabProps> = ({
  businessMaturityLevel,
  costDetails,
  testId,
  roiEstimate,
}) => (
  <div
    data-testid={testId || SECURITY_SUMMARY_WIDGET_IDS.section("content-business")}
    className="space-y-lg"
  >
    <p className={WidgetClasses.body}>
      Business value and financial impact of your security levels.
    </p>

    <section>
      <h3 className={WidgetClasses.subheading}>Business Value Summary</h3>
      <div className={WidgetClasses.grid2Cols}>
        <KeyValuePair label="Business Maturity" value={businessMaturityLevel} />
        <KeyValuePair label="Estimated ROI" value={roiEstimate} />
      </div>
    </section>

    <section>
      <h3 className={WidgetClasses.subheading}>Cost Summary</h3>
      <div className={WidgetClasses.grid3Cols}>
        <KeyValuePair label="CAPEX" value={formatCurrency(costDetails.totalCapex)} />
        <KeyValuePair label="OPEX" value={formatCurrency(costDetails.totalOpex)} />
        <KeyValuePair label="Total" value={formatCurrency(costDetails.totalCost)} />
      </div>
    </section>
  </div>
);
