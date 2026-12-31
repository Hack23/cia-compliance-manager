import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SecurityMetricsService } from "../services/securityMetricsService";
import { useSecurityMetricsService } from "./useSecurityMetricsService";

describe("useSecurityMetricsService", () => {
  it("initializes a metrics service after mount", async () => {
    const { result } = renderHook(() => useSecurityMetricsService());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error).toBeNull();
    expect(result.current.securityMetricsService).toBeInstanceOf(
      SecurityMetricsService
    );
  });

  it("provides working metrics from the initialized service", async () => {
    const { result } = renderHook(() => useSecurityMetricsService());
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    const metrics = result.current.securityMetricsService!.getSecurityMetrics(
      "Moderate",
      "Moderate",
      "Moderate"
    );
    expect(metrics).toBeDefined();
    expect(typeof metrics.overallScore).toBe("number");
  });

  it("refreshService creates a new service instance", async () => {
    const { result } = renderHook(() => useSecurityMetricsService());
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    const first = result.current.securityMetricsService;

    await act(async () => {
      await result.current.refreshService();
    });

    expect(result.current.error).toBeNull();
    expect(result.current.securityMetricsService).toBeInstanceOf(
      SecurityMetricsService
    );
    expect(result.current.securityMetricsService).not.toBe(first);
  });
});
