import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useCIADataProvider } from "./useCIADataProvider";

// Mock the data provider module: the hook consumes the shared
// `defaultDataProvider` singleton synchronously
vi.mock("../services/dataProviders", () => ({
  defaultDataProvider: {
    availabilityOptions: { minimal: { description: "Test" } },
    integrityOptions: { minimal: { description: "Test" } },
    confidentialityOptions: { minimal: { description: "Test" } },
    roiEstimates: { minimal: { roi: 10 } },
  },
}));

describe("useCIADataProvider", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should provide the data provider synchronously without a loading state", () => {
    const { result } = renderHook(() => useCIADataProvider());

    // Static singleton data: available immediately on first render
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBe(null);
    expect(result.current.dataProvider).not.toBe(null);
    expect(result.current.dataProvider).toHaveProperty("availabilityOptions");
    expect(result.current.dataProvider).toHaveProperty("integrityOptions");
    expect(result.current.dataProvider).toHaveProperty(
      "confidentialityOptions",
    );
    expect(result.current.dataProvider).toHaveProperty("roiEstimates");
  });

  it("should return the same singleton across renders and refreshes", async () => {
    const { result, rerender } = renderHook(() => useCIADataProvider());
    const originalProvider = result.current.dataProvider;

    rerender();
    expect(result.current.dataProvider).toBe(originalProvider);

    // Refresh is a no-op for static data but must resolve cleanly and
    // keep returning the same singleton
    await act(async () => {
      await result.current.refreshDataProvider();
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBe(null);
    expect(result.current.dataProvider).toBe(originalProvider);
  });
});
