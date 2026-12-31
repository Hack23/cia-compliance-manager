import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useTechnicalDetailsData } from "./useTechnicalDetailsData";

const LEVELS = ["None", "Low", "Moderate", "High", "Very High"] as const;

type TechnicalDetails = {
  description: string;
  technical: string;
  recommendations: string[];
};

const asDetails = (value: unknown): TechnicalDetails =>
  value as TechnicalDetails;

describe("useTechnicalDetailsData", () => {
  it("falls back to default technical details when no service is provided", () => {
    const { result } = renderHook(() =>
      useTechnicalDetailsData("High", "Moderate", "Low", null)
    );

    for (const details of [
      asDetails(result.current.confidentialityDetails),
      asDetails(result.current.integrityDetails),
      asDetails(result.current.availabilityDetails),
    ]) {
      expect(typeof details.description).toBe("string");
      expect(details.description.length).toBeGreaterThan(0);
      expect(typeof details.technical).toBe("string");
      expect(Array.isArray(details.recommendations)).toBe(true);
      expect(details.recommendations.length).toBeGreaterThan(0);
    }
  });

  it("uses service-provided details when available", () => {
    const canned = {
      description: "service description",
      technical: "service technical",
      recommendations: ["svc-rec"],
    };
    const service = { getComponentDetails: vi.fn(() => canned) };

    const { result } = renderHook(() =>
      useTechnicalDetailsData("High", "High", "High", service)
    );

    expect(service.getComponentDetails).toHaveBeenCalledWith(
      "confidentiality",
      "High"
    );
    expect(result.current.confidentialityDetails).toBe(canned);
    expect(result.current.availabilityDetails).toBe(canned);
  });

  it("falls back to defaults when the service returns nothing", () => {
    const service = { getComponentDetails: vi.fn(() => undefined) };

    const { result } = renderHook(() =>
      useTechnicalDetailsData("Moderate", "Moderate", "Moderate", service)
    );

    expect(asDetails(result.current.confidentialityDetails).description.length).toBeGreaterThan(0);
  });

  it("falls back to defaults when the service throws", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const service = {
      getComponentDetails: vi.fn(() => {
        throw new Error("boom");
      }),
    };

    const { result } = renderHook(() =>
      useTechnicalDetailsData("Low", "Low", "Low", service)
    );

    expect(asDetails(result.current.integrityDetails).description.length).toBeGreaterThan(0);
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it("reports complexity metrics for each component", () => {
    const { result } = renderHook(() =>
      useTechnicalDetailsData("None", "High", "Very High", null)
    );

    for (const complexity of [
      result.current.confidentialityComplexity,
      result.current.integrityComplexity,
      result.current.availabilityComplexity,
    ]) {
      expect(typeof complexity.value).toBe("number");
      expect(complexity.value).toBeGreaterThanOrEqual(0);
      expect(typeof complexity.label).toBe("string");
      expect(complexity.label.length).toBeGreaterThan(0);
    }
  });

  it("exposes helper getters backed by defaults", () => {
    const { result } = renderHook(() =>
      useTechnicalDetailsData("High", "High", "High", null)
    );

    expect(result.current.getTechnicalDescription("integrity", "High").length).toBeGreaterThan(0);
    expect(Array.isArray(result.current.getTechnicalRequirements("integrity", "High"))).toBe(true);
    expect(result.current.getTechnologies("availability", "High").length).toBeGreaterThan(0);
    expect(result.current.getConfigurations("confidentiality", "High").length).toBeGreaterThan(0);
    expect(Array.isArray(result.current.getExpertiseRequired("availability", "High"))).toBe(true);
  });

  it("covers every security level without throwing", () => {
    LEVELS.forEach((level) => {
      const { result } = renderHook(() =>
        useTechnicalDetailsData(level, level, level, null)
      );
      expect(asDetails(result.current.availabilityDetails).description.length).toBeGreaterThan(0);
    });
  });
});
