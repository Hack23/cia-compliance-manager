import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Custom hook to sync state with localStorage
 * 
 * ## Business Perspective
 * 
 * Enables widgets to remember user preferences and settings across browser
 * sessions, improving user experience by maintaining personalized configurations.
 * This is particularly valuable for security officers who configure specific
 * security levels and want their settings persisted. 💾
 * 
 * ## Technical Perspective
 * 
 * Provides a React state hook that automatically syncs with localStorage,
 * handling JSON serialization/deserialization and SSR compatibility. Uses
 * the same API as useState for familiarity.
 * 
 * @template T - Type of the stored value
 * @param key - localStorage key to use for storage
 * @param initialValue - Initial value if key doesn't exist in localStorage
 * @returns Tuple of [storedValue, setValue] similar to useState
 * 
 * @example
 * ```tsx
 * // Store user's preferred theme
 * const [theme, setTheme] = useLocalStorage('theme', 'light');
 * 
 * return (
 *   <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
 *     Toggle Theme
 *   </button>
 * );
 * ```
 * 
 * @example
 * ```tsx
 * // Store security level preferences
 * const [savedLevels, setSavedLevels] = useLocalStorage('securityLevels', {
 *   availability: 'Moderate',
 *   integrity: 'Moderate',
 *   confidentiality: 'Moderate'
 * });
 * ```
 * 
 * @example
 * ```tsx
 * // Store widget visibility preferences
 * const [widgetPrefs, setWidgetPrefs] = useLocalStorage('widgetPreferences', {
 *   showDetails: true,
 *   expandedSections: ['overview', 'metrics']
 * });
 * ```
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  validate?: (value: unknown) => value is T
): [T, (value: T | ((prev: T) => T)) => void] {
  const validateRef = useRef(validate);
  validateRef.current = validate;
  const initialValueRef = useRef(initialValue);
  initialValueRef.current = initialValue;

  const readStoredValue = useCallback((): T => {
    if (typeof window === 'undefined') {
      return initialValueRef.current;
    }

    try {
      const item = window.localStorage.getItem(key);
      if (item === null) {
        return initialValueRef.current;
      }
      const parsed: unknown = JSON.parse(item);
      const validator = validateRef.current;
      if (validator && !validator(parsed)) {
        console.warn(
          `Discarding invalid localStorage value for key "${key}"; falling back to initial value.`
        );
        window.localStorage.removeItem(key);
        return initialValueRef.current;
      }
      return parsed as T;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValueRef.current;
    }
  }, [key]);

  const [storedValue, setStoredValue] = useState<T>(readStoredValue);
  const storedValueRef = useRef(storedValue);
  storedValueRef.current = storedValue;

  // Compute the next value outside the state updater so the updater stays
  // pure (React may invoke updaters twice in development StrictMode).
  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      const valueToStore =
        value instanceof Function ? value(storedValueRef.current) : value;
      storedValueRef.current = valueToStore;
      setStoredValue(valueToStore);

      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (storageError) {
          console.error(
            `Error saving to localStorage key "${key}":`,
            storageError
          );
        }
      }
    },
    [key]
  );

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const handleStorageChange = (e: StorageEvent): void => {
      if (e.key !== key) {
        return;
      }

      if (e.newValue === null) {
        // Key was removed in another tab: reset to the initial value.
        const fallback = initialValueRef.current;
        storedValueRef.current = fallback;
        setStoredValue(fallback);
        return;
      }

      try {
        const parsed: unknown = JSON.parse(e.newValue);
        const validator = validateRef.current;
        if (validator && !validator(parsed)) {
          console.warn(
            `Ignoring invalid cross-tab localStorage value for key "${key}".`
          );
          return;
        }
        storedValueRef.current = parsed as T;
        setStoredValue(parsed as T);
      } catch (error) {
        console.warn(`Error parsing storage event for key "${key}":`, error);
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [key]);

  return [storedValue, setValue];
}
