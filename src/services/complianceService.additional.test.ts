import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createMockDataProvider } from "../tests/testMocks/mockTypes";
import { SecurityLevel } from "../types/cia";
import { ComplianceService } from "./complianceService";

// This file replaces previous tests that were trying to import private functions
describe("ComplianceService Internal Functions", () => {
  let _service: ComplianceService;

  beforeEach(() => {
    _service = new ComplianceService(createMockDataProvider());
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("getComplianceStatus", () => {
    it("returns framework categorization arrays", () => {
      const status = _service.getComplianceStatus(
        "Moderate" as SecurityLevel,
        "Moderate" as SecurityLevel,
        "Moderate" as SecurityLevel,
      );

      expect(status).toBeDefined();
      expect(Array.isArray(status.compliantFrameworks)).toBe(true);
      expect(Array.isArray(status.partiallyCompliantFrameworks)).toBe(true);
      expect(Array.isArray(status.nonCompliantFrameworks)).toBe(true);
    });
  });
});
