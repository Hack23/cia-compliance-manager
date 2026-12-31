import { describe, expect, it } from "vitest";
import { createEmptyCIADetails } from "./serviceUtils";

describe("createEmptyCIADetails", () => {
  it("returns the documented empty shape", () => {
    expect(createEmptyCIADetails()).toEqual({
      description: "",
      technical: "",
      businessImpact: "",
      capex: 0,
      opex: 0,
      bg: "#ffffff",
      text: "#000000",
      recommendations: [],
      uptime: "N/A",
      rto: "N/A",
      rpo: "N/A",
      mttr: "N/A",
    });
  });

  it("returns a fresh object (and fresh recommendations array) per call", () => {
    const first = createEmptyCIADetails();
    const second = createEmptyCIADetails();

    expect(first).not.toBe(second);
    expect(first.recommendations).not.toBe(second.recommendations);

    first.recommendations.push("mutated");
    expect(createEmptyCIADetails().recommendations).toEqual([]);
  });
});
