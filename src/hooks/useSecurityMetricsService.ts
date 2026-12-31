import { useCallback, useEffect, useRef, useState } from "react";
import {
  createSecurityMetricsService,
  SecurityMetricsService,
} from "../services/securityMetricsService";
import { useCIADataProvider } from "./useCIADataProvider";

/**
 * Hook for accessing the SecurityMetricsService
 *
 * @returns An object containing the SecurityMetricsService instance, loading state, and error
 */
export const useSecurityMetricsService = () => {
  const [securityMetricsService, setSecurityMetricsService] =
    useState<SecurityMetricsService | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const { dataProvider } = useCIADataProvider();
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const initService = useCallback(async () => {
    try {
      if (isMountedRef.current) {
        setIsLoading(true);
        setError(null);
      }

      const service = dataProvider
        ? createSecurityMetricsService(dataProvider)
        : createSecurityMetricsService();

      if (isMountedRef.current) {
        setSecurityMetricsService(service);
      }
    } catch (err) {
      console.error("Error initializing security metrics service:", err);
      if (isMountedRef.current) {
        setError(
          err instanceof Error
            ? err
            : new Error("Failed to initialize security metrics service")
        );
        setSecurityMetricsService(null);
      }
    } finally {
      if (isMountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [dataProvider]);

  useEffect(() => {
    initService();
  }, [initService]);

  return {
    securityMetricsService,
    error,
    isLoading,
    refreshService: initService,
  };
};
