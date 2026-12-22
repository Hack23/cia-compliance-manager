import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { SecurityLevel } from "../types/cia";
import { useSecuritySummaryData } from "./useSecuritySummaryData";

type SummaryData = ReturnType<typeof useSecuritySummaryData>;

const getData = (
  level: SecurityLevel,
  contentService: unknown = null,
  complianceService: unknown = null
): SummaryData =>
  renderHook(() =>
    useSecuritySummaryData(level, level, level, contentService, complianceService)
  ).result.current;

describe("useSecuritySummaryData", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each([
    ["None", 0, "Critical Risk", "Minimal Security", "Basic", "2-4 weeks", "Individual Effort"],
    ["Low", 25, "High Risk", "Basic Security", "Basic", "2-4 weeks", "Individual Effort"],
    ["Moderate", 50, "Medium Risk", "Standard Security", "Standard", "1-2 months", "Small Team"],
    ["High", 75, "Low Risk", "Enhanced Security", "Advanced", "2-4 months", "Dedicated Team"],
    ["Very High", 100, "Minimal Risk", "Maximum Security", "Strategic", "3-6 months", "Specialized Team"],
  ] as const)(
    "derives defaults for %s without services",
    (level, score, risk, classification, maturity, time, resources) => {
      const data = getData(level);

      expect(data.securityScore).toBe(score);
      expect(data.riskLevel).toBe(risk);
      expect(data.securityClassification).toBe(classification);
      expect(data.businessMaturityLevel).toBe(maturity);
      expect(data.implementationTime).toBe(time);
      expect(data.requiredResources).toBe(resources);
      expect(data.complianceStatus).toBeNull();
    }
  );

  it("prefers values from the services", () => {
    const data = getData(
      "High",
      {
        getSecurityClassification: () => "Custom class",
        getImplementationComplexity: () => "Custom complexity",
        getTotalImplementationTime: () => "9 months",
        getRequiredExpertise: () => "Custom team",
      },
      { getComplianceStatus: () => ({ status: "OK", complianceScore: 90 }) }
    );

    expect(data.securityClassification).toBe("Custom class");
    expect(data.implementationComplexity).toBe("Custom complexity");
    expect(data.implementationTime).toBe("9 months");
    expect(data.requiredResources).toBe("Custom team");
    expect(data.complianceStatus).toMatchObject({
      complianceScore: 90,
      compliantFrameworks: [],
      partiallyCompliantFrameworks: [],
      nonCompliantFrameworks: [],
    });
  });

  it("falls back to defaults when services throw", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const fail = (): never => {
      throw new Error("Service down");
    };

    const data = getData(
      "Moderate",
      {
        getSecurityClassification: fail,
        getImplementationComplexity: fail,
        getTotalImplementationTime: fail,
        getRequiredExpertise: fail,
      },
      { getComplianceStatus: fail }
    );

    expect(data.securityClassification).toBe("Standard Security");
    expect(data.implementationComplexity).toBe("Moderate");
    expect(data.implementationTime).toBe("1-2 months");
    expect(data.requiredResources).toBe("Small Team");
    expect(data.complianceStatus).toBeNull();
  });
});
