import { useCallback } from "react";
import { CIADataProvider } from "../types/cia-services";
import { defaultDataProvider } from "../services/dataProviders";

/**
 * Hook that provides access to the CIA data provider
 *
 * The provider is a shared singleton (services/dataProviders) backed by
 * static data, so it is available synchronously on every mount instead of
 * being re-created (via dynamic import) per component.
 *
 * @returns An object containing the data provider, loading state, and error
 */
export const useCIADataProvider = () => {
  const refreshDataProvider = useCallback(async (): Promise<void> => {
    // Static singleton data: nothing to re-fetch. Retained for API
    // compatibility with callers that expect a refresh function.
  }, []);

  const result: {
    dataProvider: CIADataProvider;
    error: Error | null;
    isLoading: boolean;
    refreshDataProvider: () => Promise<void>;
  } = {
    dataProvider: defaultDataProvider,
    error: null,
    isLoading: false,
    refreshDataProvider,
  };

  return result;
};
