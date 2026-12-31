import { describe, expect, it } from "vitest";
import type { SecurityLevel } from "../types/cia";
import {
  getDefaultConfigurations,
  getDefaultDescription,
  getDefaultExpertise,
  getDefaultRequirements,
  getDefaultTechDescription,
  getDefaultTechnicalDetails,
  getDefaultTechnologies,
} from "./technicalDetailsDefaults";

const LEVELS: SecurityLevel[] = ["None", "Low", "Moderate", "High", "Very High"];
const COMPONENTS = ["confidentiality", "integrity", "availability"];

describe("technicalDetailsDefaults", () => {
  it("getDefaultTechnicalDetails composes description, technical and recommendations", () => {
    const details = getDefaultTechnicalDetails("confidentiality", "High");

    expect(details.description).toBe(getDefaultDescription("confidentiality", "High"));
    expect(details.technical).toBe(getDefaultTechDescription("confidentiality", "High"));
    expect(details.recommendations).toEqual(getDefaultRequirements("confidentiality", "High"));
  });

  it("returns non-empty strings for every component/level across all text getters", () => {
    const getters = [
      getDefaultDescription,
      getDefaultTechDescription,
      getDefaultTechnologies,
      getDefaultConfigurations,
    ];

    for (const component of COMPONENTS) {
      for (const level of LEVELS) {
        for (const getter of getters) {
          const text = getter(component, level);
          expect(typeof text).toBe("string");
          expect(text.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("returns non-empty arrays for requirements and expertise", () => {
    for (const component of COMPONENTS) {
      for (const level of LEVELS) {
        const requirements = getDefaultRequirements(component, level);
        expect(Array.isArray(requirements)).toBe(true);
        expect(requirements.length).toBeGreaterThan(0);
        expect(requirements.every((r) => typeof r === "string" && r.length > 0)).toBe(true);

        const expertise = getDefaultExpertise(component, level);
        expect(Array.isArray(expertise)).toBe(true);
        expect(expertise.length).toBeGreaterThan(0);
      }
    }
  });

  it("varies descriptions by level for at least one component", () => {
    const descriptions = LEVELS.map((level) =>
      getDefaultDescription("availability", level)
    );
    expect(new Set(descriptions).size).toBeGreaterThan(1);
  });

  it("degrades gracefully for unknown components", () => {
    expect(getDefaultDescription("bogus-component", "Moderate").length).toBeGreaterThan(0);
    expect(getDefaultRequirements("bogus-component", "Moderate").length).toBeGreaterThan(0);
    expect(getDefaultExpertise("bogus-component", "Moderate").length).toBeGreaterThan(0);
  });
});
