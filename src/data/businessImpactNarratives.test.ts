import { describe, expect, it } from "vitest";
import {
  getBusinessBenefits,
  getImplementationConsiderations,
} from "./businessImpactNarratives";

describe("businessImpactNarratives", () => {
  it.each([
    [0, 2, "Basic protection"],
    [3, 5, "Moderate risk reduction"],
    [6, 8, "Significant protection"],
    [9, 12, "Comprehensive protection"],
  ])("uses one tier for totals %s to %s", (low, high, start) => {
    expect(getBusinessBenefits(low)[0].description).toMatch(start);
    expect(getBusinessBenefits(high)).toEqual(getBusinessBenefits(low));
  });

  it("puts the implementation effort first", () => {
    const [effort, ...rest] = getImplementationConsiderations(6, "Moderate");

    expect(effort.title).toBe("Implementation Effort");
    expect(effort.description).toMatch(/^Moderate complexity/);
    expect(rest.length).toBeGreaterThan(0);
  });
});
