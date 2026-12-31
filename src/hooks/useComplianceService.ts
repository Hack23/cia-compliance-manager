import { useEffect, useMemo, useState } from "react";
import { ComplianceServiceAdapter } from "../services/ComplianceServiceAdapter";
import { defaultDataProvider } from "../services/dataProviders";

/**
 * Hook to access compliance service functionality
 *
 * ## Business Perspective
 *
 * Provides compliance status and framework validation capabilities for CIA security levels.
 * Enables widgets to determine which compliance frameworks are satisfied based on
 * selected security configurations. 📋
 *
 * @returns Object containing complianceService, isLoading state, and error state
 *
 * @example
 * ```typescript
 * const { complianceService, isLoading, error } = useComplianceService();
 *
 * if (!isLoading && complianceService) {
 *   const status = complianceService.getComplianceStatus('High', 'High', 'High');
 *   console.log(status?.compliantFrameworks);
 * }
 * ```
 */
export function useComplianceService() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  // The adapter reads CAPEX/OPEX/ROI data from the shared default provider,
  // which is the single canonical cost model (see services/dataProviders).
  const complianceService = useMemo(
    () => new ComplianceServiceAdapter(defaultDataProvider),
    []
  );

  useEffect(() => {
    let isMounted = true;

    const initializeService = async () => {
      try {
        if (complianceService) {
          if (isMounted) {
            setIsLoading(false);
          }
        }
      } catch (err) {
        console.error("Failed to initialize compliance service:", err);
        if (isMounted) {
          setError(err instanceof Error ? err : new Error("An error occurred"));
          setIsLoading(false);
        }
      }
    };

    initializeService();

    return () => {
      isMounted = false;
    };
  }, [complianceService]);

  return {
    isLoading,
    complianceService,
    error,
  };
}
