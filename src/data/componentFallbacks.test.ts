import { describe, expect, it } from "vitest";
import type { SecurityLevel } from "../types/cia";
import { CIA_COMPONENTS } from "../utils/ciaColorUtils";
import {
  getDefaultExpertise,
  getDefaultValueStatements,
} from "./componentFallbacks";

const LEVELS: SecurityLevel[] = ["None", "Low", "Moderate", "High", "Very High"];

describe("componentFallbacks", () => {
  it.each(CIA_COMPONENTS)("covers every level for %s", (component) => {
    LEVELS.forEach((level) => {
      expect(getDefaultValueStatements(component, level).length).toBeGreaterThan(0);
      expect(getDefaultExpertise(component, level).length).toBeGreaterThan(0);
    });
  });

  it("groups value statements into basic, moderate, and strong", () => {
    const get = (level: SecurityLevel): string[] =>
      getDefaultValueStatements("integrity", level);

    expect(get("None")).toEqual(get("Low"));
    expect(get("High")).toEqual(get("Very High"));
    expect(get("Moderate")).not.toEqual(get("High"));
  });

  it("falls back for an unknown level", () => {
    expect(
      getDefaultExpertise("integrity", "Extreme" as SecurityLevel)
    ).toEqual(["General security knowledge"]);
  });
});
