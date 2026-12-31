import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ComplianceServiceAdapter } from "../services/ComplianceServiceAdapter";
import { useComplianceService } from "./useComplianceService";

describe("useComplianceService", () => {
  it("provides a ready compliance adapter after mount", async () => {
    const { result } = renderHook(() => useComplianceService());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error).toBeNull();
    expect(result.current.complianceService).toBeInstanceOf(
      ComplianceServiceAdapter
    );
  });

  it("returns a stable adapter instance across re-renders", async () => {
    const { result, rerender } = renderHook(() => useComplianceService());
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    const first = result.current.complianceService;

    rerender();

    expect(result.current.complianceService).toBe(first);
  });

  it("exposes working compliance status queries backed by real data", async () => {
    const { result } = renderHook(() => useComplianceService());
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    const status = result.current.complianceService.getComplianceStatus(
      "High",
      "High",
      "High"
    );
    expect(Array.isArray(status.compliantFrameworks)).toBe(true);
    expect(Array.isArray(status.nonCompliantFrameworks)).toBe(true);
    // High security meets at least the core frameworks
    expect(status.compliantFrameworks.length).toBeGreaterThan(0);
  });
});
