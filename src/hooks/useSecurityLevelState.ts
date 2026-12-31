import { useState, useCallback } from 'react';
import { SecurityLevel, CIAComponent, parseSecurityLevel } from '../types/cia';

/**
 * State object containing security levels for all CIA components
 * 
 * @property availability - Availability security level
 * @property integrity - Integrity security level
 * @property confidentiality - Confidentiality security level
 */
export interface SecurityLevelState {
  /** Availability security level */
  availability: SecurityLevel;
  /** Integrity security level */
  integrity: SecurityLevel;
  /** Confidentiality security level */
  confidentiality: SecurityLevel;
}

/**
 * Return type for useSecurityLevelState hook
 */
export interface UseSecurityLevelStateReturn {
  /** Current security levels for all components */
  levels: SecurityLevelState;
  
  /** Updates security level for a specific component */
  setLevel: (component: CIAComponent, level: SecurityLevel) => void;

  /**
   * Replaces all security levels at once (e.g. when adopting values
   * persisted or changed in another browser tab).
   * @throws {RangeError} If any value is not a recognised security level
   */
  setLevels: (next: SecurityLevelState) => void;
  
  /** Resets all security levels to default */
  resetLevels: (defaultLevel?: SecurityLevel) => void;
  
  /** Gets security level for a specific component */
  getLevel: (component: CIAComponent) => SecurityLevel;
}

/**
 * Custom hook for managing CIA triad security levels
 * 
 * ## Business Perspective
 * 
 * Provides unified state management for security officers to configure
 * organizational security posture across all three CIA components. This
 * centralization ensures consistent security level handling and simplifies
 * state management across the application. 🔒
 * 
 * ## Technical Perspective
 * 
 * Extracts common security level state management pattern found in 8+ widgets,
 * reducing code duplication by ~20% and ensuring consistent behavior. Uses
 * React hooks best practices with proper memoization for optimal performance.
 * 
 * @param initialLevels - Initial security levels (defaults to 'Moderate' for all components)
 * @returns Security level state and update functions
 * 
 * @example
 * ```tsx
 * // Basic usage with defaults
 * const { levels, setLevel, getLevel } = useSecurityLevelState();
 * 
 * // Update a level
 * setLevel('availability', 'High');
 * 
 * // Get a level
 * const currentLevel = getLevel('integrity');
 * 
 * // Initialize with custom levels
 * const { levels } = useSecurityLevelState({
 *   availability: 'High',
 *   integrity: 'Moderate',
 *   confidentiality: 'Very High'
 * });
 * 
 * // Reset all levels
 * resetLevels('Low');
 * ```
 */
export function useSecurityLevelState(
  initialLevels?: Partial<SecurityLevelState>
): UseSecurityLevelStateReturn {
  const [levels, setLevelsState] = useState<SecurityLevelState>({
    availability: initialLevels?.availability ?? 'Moderate',
    integrity: initialLevels?.integrity ?? 'Moderate',
    confidentiality: initialLevels?.confidentiality ?? 'Moderate',
  });

  const setLevel = useCallback((component: CIAComponent, level: SecurityLevel) => {
    setLevelsState(prev => ({ ...prev, [component]: level }));
  }, []);

  const setLevels = useCallback((next: SecurityLevelState) => {
    const availability = parseSecurityLevel(next.availability);
    const integrity = parseSecurityLevel(next.integrity);
    const confidentiality = parseSecurityLevel(next.confidentiality);
    if (!availability || !integrity || !confidentiality) {
      throw new RangeError(
        `Invalid security levels: ${JSON.stringify(next)}. Expected values from: None, Low, Moderate, High, Very High.`
      );
    }
    setLevelsState({ availability, integrity, confidentiality });
  }, []);

  const resetLevels = useCallback((defaultLevel: SecurityLevel = 'Moderate') => {
    setLevelsState({
      availability: defaultLevel,
      integrity: defaultLevel,
      confidentiality: defaultLevel,
    });
  }, []);

  const getLevel = useCallback((component: CIAComponent): SecurityLevel => {
    return levels[component];
  }, [levels]);

  return { levels, setLevel, setLevels, resetLevels, getLevel };
}

/**
 * Type guard for a persisted SecurityLevelState value.
 *
 * Used to validate localStorage payloads before they are trusted:
 * every component level must be a recognised security level.
 */
export function isSecurityLevelState(value: unknown): value is SecurityLevelState {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    parseSecurityLevel(candidate.availability) !== undefined &&
    parseSecurityLevel(candidate.integrity) !== undefined &&
    parseSecurityLevel(candidate.confidentiality) !== undefined
  );
}
