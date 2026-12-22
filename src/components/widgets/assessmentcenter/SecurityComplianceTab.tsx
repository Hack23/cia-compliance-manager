import React from "react";
import { SECURITY_SUMMARY_WIDGET_IDS } from "../../../constants/testIds";
import type { StatusType } from "../../../types/common/StatusTypes";
import type { ComplianceStatusType } from "../../../types/compliance";
import { WidgetClasses, cn } from "../../../utils/tailwindClassHelpers";
import ProgressBar, { type ProgressBarVariant } from "../../common/ProgressBar";
import StatusBadge from "../../common/StatusBadge";

/**
 * Props for SecurityComplianceTab component
 */
export interface SecurityComplianceTabProps {
  /** Shown instead of the compliance score while none is available */
  securityScore: number;
  complianceStatus: ComplianceStatusType | null;
  testId: string;
}

function getScoreVariant(score: number): ProgressBarVariant {
  if (score >= 80) return "success";
  return score >= 50 ? "warning" : "error";
}

/**
 * Compliance tab component for SecuritySummaryWidget
 * Displays the compliance score and every framework grouped by status
 */
export const SecurityComplianceTab: React.FC<SecurityComplianceTabProps> = ({
  securityScore,
  complianceStatus,
  testId,
}) => {
  const score = complianceStatus?.complianceScore ?? securityScore;
  const groups: { title: string; status: StatusType; frameworks: string[] }[] =
    complianceStatus
      ? [
          {
            title: "Compliant",
            status: "success",
            frameworks: complianceStatus.compliantFrameworks ?? [],
          },
          {
            title: "Partial",
            status: "warning",
            frameworks: complianceStatus.partiallyCompliantFrameworks ?? [],
          },
          {
            title: "Not compliant",
            status: "error",
            frameworks: complianceStatus.nonCompliantFrameworks ?? [],
          },
        ]
      : [];

  return (
    <div
      data-testid={testId || SECURITY_SUMMARY_WIDGET_IDS.section("content-compliance")}
      className="space-y-lg"
    >
      <section>
        <h3 className={WidgetClasses.subheading}>Compliance Status</h3>
        <div className={WidgetClasses.card}>
          <div className="mb-xs flex items-center justify-between gap-sm">
            <span className="text-body">
              {complianceStatus ? "Score" : "Security score"}
            </span>
            <span className="text-body-lg font-bold">{score}%</span>
          </div>
          <ProgressBar
            label="Compliance score"
            value={score}
            variant={getScoreVariant(score)}
          />
        </div>
      </section>

      {groups.length > 0 && (
        <section>
          <h3 className={WidgetClasses.subheading}>Framework Status</h3>
          <div className="space-y-sm">
            {groups.map(({ title, status, frameworks }) => (
              <div key={title} className={WidgetClasses.card}>
                <h4 className="flex items-center justify-between gap-sm text-body font-semibold">
                  {title}
                  <StatusBadge status={status} size="sm">
                    {frameworks.length}
                  </StatusBadge>
                </h4>
                {frameworks.length > 0 ? (
                  <ul className={cn(WidgetClasses.body, "mt-xs list-disc space-y-xs pl-5")}>
                    {frameworks.map((framework) => (
                      <li key={framework}>{framework}</li>
                    ))}
                  </ul>
                ) : (
                  <p className={cn(WidgetClasses.body, "mt-xs")}>None</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
