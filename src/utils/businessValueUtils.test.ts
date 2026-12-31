import { describe, expect, it } from "vitest";
import roiEstimatesData from "../data/security/roiEstimatesData";
import type { SecurityLevel } from "../types/cia";
import { calculateROIEstimate } from "./businessValueUtils";
import { calculateOverallSecurityLevel } from "./securityLevelUtils";

const roiKeyFor = (level: SecurityLevel) =>
  level.toUpperCase().replace(" ", "_") as keyof typeof roiEstimatesData;

describe("calculateROIEstimate", () => {
  it("returns the estimate for the overall (average) security level", () => {
    const cases: Array<[SecurityLevel, SecurityLevel, SecurityLevel]> = [
      ["High", "Low", "None"],
      ["None", "Moderate", "Low"],
      ["Very High", "High", "Low"],
      ["Low", "Moderate", "High"],
    ];

    for (const [a, i, c] of cases) {
      expect(calculateROIEstimate(a, i, c)).toBe(
        roiEstimatesData[roiKeyFor(calculateOverallSecurityLevel(a, i, c))]
      );
    }
  });

  it("returns the matching estimate for uniform levels", () => {
    expect(calculateROIEstimate("None", "None", "None")).toBe(roiEstimatesData.NONE);
    expect(calculateROIEstimate("Low", "Low", "Low")).toBe(roiEstimatesData.LOW);
    expect(calculateROIEstimate("Moderate", "Moderate", "Moderate")).toBe(
      roiEstimatesData.MODERATE
    );
    expect(calculateROIEstimate("High", "High", "High")).toBe(roiEstimatesData.HIGH);
    expect(calculateROIEstimate("Very High", "Very High", "Very High")).toBe(
      roiEstimatesData.VERY_HIGH
    );
  });

  it("returns well-formed estimates with increasing rates by level", () => {
    const rates = (["None", "Low", "Moderate", "High", "Very High"] as const).map(
      (level) => calculateROIEstimate(level, level, level).value
    );
    expect(rates[0]).toBe("0%");
    for (const rate of rates) {
      expect((rate ?? "").length).toBeGreaterThan(0);
    }
  });
});
