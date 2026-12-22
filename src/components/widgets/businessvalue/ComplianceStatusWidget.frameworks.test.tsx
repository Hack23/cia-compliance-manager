import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { COMPLIANCE_TEST_IDS } from "../../../constants/testIds";
import ComplianceStatusWidget from "./ComplianceStatusWidget";

const { service } = vi.hoisted(() => ({
  service: {
    getComplianceStatus: vi.fn(),
    getComplianceStatusText: vi.fn(),
    getComplianceGapAnalysis: vi.fn(),
    getFrameworkRequiredLevel: vi.fn(),
  },
}));

vi.mock("../../../hooks/useComplianceService", () => ({
  useComplianceService: () => ({
    complianceService: service,
    error: null,
    isLoading: false,
  }),
}));

const renderWidget = (): void => {
  render(
    <ComplianceStatusWidget
      availabilityLevel="Low"
      integrityLevel="High"
      confidentialityLevel="Very High"
    />
  );
};

const fail = (): never => {
  throw new Error("Service down");
};

describe("ComplianceStatusWidget frameworks", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    service.getComplianceStatus.mockReturnValue({
      compliantFrameworks: ["SOC2"],
      partiallyCompliantFrameworks: [],
      nonCompliantFrameworks: ["HIPAA"],
      complianceScore: 85,
      status: "Mostly compliant",
    });
    service.getComplianceGapAnalysis.mockReturnValue({
      gaps: ["Gap 1", "Gap 2", { recommendations: ["Step 1", "Step 2"] }, {}],
    });
  });

  it.each([
    [85, "On track", "Prepare for upcoming regulatory changes"],
    [65, "Needs work", "Implement regular compliance monitoring"],
    [20, "At risk", "Focus on foundational security controls"],
  ])("rates a score of %s as %s", (complianceScore, label, tip) => {
    service.getComplianceStatus.mockReturnValue({
      compliantFrameworks: [],
      partiallyCompliantFrameworks: [],
      nonCompliantFrameworks: [],
      complianceScore,
    });
    renderWidget();

    expect(screen.getByText(label)).toBeInTheDocument();
    expect(screen.getByText(tip)).toBeInTheDocument();
  });

  it("compares selected with required levels and lists every step", () => {
    renderWidget();
    fireEvent.click(screen.getByRole("button", { name: "HIPAA" }));

    const row = (name: string): HTMLElement =>
      screen.getByRole("row", { name: new RegExp(name) });
    expect(row("Availability")).toHaveTextContent(/below requirement.*High/);
    expect(row("Integrity")).toHaveTextContent("requirement met");
    expect(row("Confidentiality")).toHaveTextContent("requirement met");
    ["Gap 1", "Gap 2", "Step 1", "Step 2"].forEach((gap) => {
      expect(screen.getByText(gap)).toBeInTheDocument();
    });
  });

  it("closes the analysis when the framework is selected again", () => {
    renderWidget();
    const button = screen.getByRole("button", { name: "HIPAA" });

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(button);

    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });

  it("omits empty framework groups", () => {
    renderWidget();

    expect(
      within(
        screen.getByTestId(COMPLIANCE_TEST_IDS.COMPLIANT_FRAMEWORKS_LIST)
      ).getByText("SOC2")
    ).toBeInTheDocument();
    expect(
      screen.queryByTestId(COMPLIANCE_TEST_IDS.PARTIALLY_COMPLIANT_FRAMEWORKS_LIST)
    ).not.toBeInTheDocument();
  });

  it("stays usable when the service throws", () => {
    service.getComplianceGapAnalysis.mockImplementation(fail);
    service.getFrameworkRequiredLevel.mockImplementation(fail);
    renderWidget();
    fireEvent.click(screen.getByRole("button", { name: "SOC2" }));

    expect(screen.getByText("No gap analysis available")).toBeInTheDocument();
    expect(screen.getAllByText("Moderate")).toHaveLength(3);
  });

  it("explains a missing status", () => {
    service.getComplianceStatus.mockImplementation(fail);
    renderWidget();

    expect(
      screen.getByText("Unable to determine compliance status")
    ).toBeInTheDocument();
  });
});
