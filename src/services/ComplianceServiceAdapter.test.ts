import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createMockDataProvider } from "../tests/testMocks/mockTypes";
import { SecurityLevel } from "../types/cia";
import {
  ComplianceServiceAdapter,
  getFrameworkCoverage,
} from "./ComplianceServiceAdapter";

describe("ComplianceServiceAdapter - Additional Coverage", () => {
  let adapter: ComplianceServiceAdapter;

  beforeEach(() => {
    adapter = new ComplianceServiceAdapter(createMockDataProvider());
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("getFrameworkRequiredLevel", () => {
    it("returns correct security level for standard frameworks", () => {
      expect(
        adapter.getFrameworkRequiredLevel("ISO 27001", "confidentiality"),
      ).toBe("Moderate");
      expect(
        adapter.getFrameworkRequiredLevel("HIPAA", "confidentiality"),
      ).toBe("High");
      expect(adapter.getFrameworkRequiredLevel("PCI DSS", "integrity")).toBe(
        "High",
      );
    });

    it("handles case-insensitive framework names", () => {
      expect(
        adapter.getFrameworkRequiredLevel("iso 27001", "confidentiality"),
      ).toBe("Moderate");
      expect(
        adapter.getFrameworkRequiredLevel("Hipaa", "confidentiality"),
      ).toBe("High");
    });
  });

  describe("getComplianceStatusText", () => {
    it("considers all three levels, not only availability", () => {
      expect(adapter.getComplianceStatusText("High", "High", "High")).toBe(
        "Compliant with all major frameworks",
      );
      expect(adapter.getComplianceStatusText("Very High", "Low", "None")).toBe(
        "Partially compliant with some frameworks",
      );
      expect(adapter.getComplianceStatusText("None")).toBe("Non-Compliant");
    });
  });

  // Test the exported function instead of a class method
  describe("getFrameworkCoverage function", () => {
    it("returns array of framework coverage data", () => {
      const result = getFrameworkCoverage({
        availability: "High" as SecurityLevel,
        integrity: "High" as SecurityLevel,
        confidentiality: "High" as SecurityLevel,
      });

      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });
  });
});
