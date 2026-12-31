import { describe, expect, it } from "vitest";
import type { SecurityLevel } from "../types/cia";
import {
  getAvailabilityUptimeTarget,
  getImplementationDescription,
  getIntegrityValidationLevel,
} from "./implementationUtils";

const LEVELS: SecurityLevel[] = ["None", "Low", "Moderate", "High", "Very High"];
const COMPONENTS = ["confidentiality", "integrity", "availability"] as const;

describe("getImplementationDescription", () => {
  it("returns specific copy for known component/level pairs", () => {
    expect(getImplementationDescription("confidentiality", "None")).toBe(
      "No data protection controls needed"
    );
    expect(getImplementationDescription("confidentiality", "Very High")).toBe(
      "Maximum protection with advanced encryption and zero-trust"
    );
    expect(getImplementationDescription("integrity", "Moderate")).toBe(
      "Data validation and cryptographic checksums"
    );
    expect(getImplementationDescription("availability", "High")).toBe(
      "High availability clustering and failover"
    );
  });

  it("returns non-empty text for every component/level combination", () => {
    for (const component of COMPONENTS) {
      for (const level of LEVELS) {
        const text = getImplementationDescription(component, level);
        expect(text.length).toBeGreaterThan(0);
      }
    }
  });

  it("returns a standard-controls fallback for unknown levels", () => {
    expect(
      getImplementationDescription("confidentiality", "Bogus" as SecurityLevel)
    ).toBe("Standard data protection controls");
    expect(
      getImplementationDescription("integrity", "Bogus" as SecurityLevel)
    ).toBe("Standard data integrity controls");
    expect(
      getImplementationDescription("availability", "Bogus" as SecurityLevel)
    ).toBe("Standard availability controls");
  });
});

describe("getIntegrityValidationLevel", () => {
  it("maps each level to its validation label", () => {
    expect(getIntegrityValidationLevel("None")).toBe("Unverified");
    expect(getIntegrityValidationLevel("Low")).toBe("Basic Validation");
    expect(getIntegrityValidationLevel("Moderate")).toBe("Validated");
    expect(getIntegrityValidationLevel("High")).toBe("Strongly Validated");
    expect(getIntegrityValidationLevel("Very High")).toBe("Formally Verified");
  });

  it("returns Unknown for invalid levels", () => {
    expect(getIntegrityValidationLevel("Bogus" as SecurityLevel)).toBe("Unknown");
  });
});

describe("getAvailabilityUptimeTarget", () => {
  it("maps each level to its uptime target", () => {
    expect(getAvailabilityUptimeTarget("None")).toBe("No guarantee");
    expect(getAvailabilityUptimeTarget("Low")).toBe("95%");
    expect(getAvailabilityUptimeTarget("Moderate")).toBe("99%");
    expect(getAvailabilityUptimeTarget("High")).toBe("99.9%");
    expect(getAvailabilityUptimeTarget("Very High")).toBe("99.999%");
  });

  it("returns Unknown for invalid levels", () => {
    expect(getAvailabilityUptimeTarget("Bogus" as SecurityLevel)).toBe("Unknown");
  });
});
