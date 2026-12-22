import React from 'react';
import { getProgressAriaProps } from '../../utils/accessibility';
import { cn } from '../../utils/tailwindClassHelpers';

/** Fill color of a {@link ProgressBar}. */
export type ProgressBarVariant =
  | 'info'
  | 'success'
  | 'warning'
  | 'error'
  | 'confidentiality'
  | 'integrity'
  | 'availability';

/** Props for the {@link ProgressBar} component. */
export interface ProgressBarProps {
  /** Accessible name; the bar has no visible text of its own */
  label: string;
  /** Current value, clamped to 0-100 */
  value: number;
  /** Fill color */
  variant?: ProgressBarVariant;
  /** Human readable value announced instead of the percentage */
  valueText?: string;
  /** Additional classes for the track */
  className?: string;
  /** Test ID, set on the filled part */
  testId?: string;
}

const FILL_CLASSES: Record<ProgressBarVariant, string> = {
  info: 'bg-info dark:bg-info-light',
  success: 'bg-success dark:bg-success-light',
  warning: 'bg-warning dark:bg-warning-light',
  error: 'bg-error dark:bg-error-light',
  confidentiality: 'bg-purple-600 dark:bg-purple-400',
  integrity: 'bg-green-600 dark:bg-green-400',
  availability: 'bg-blue-600 dark:bg-blue-400',
};

/**
 * Accessible horizontal progress bar used for scores, levels, and complexity.
 *
 * @example
 * ```tsx
 * <ProgressBar label="Security score" value={75} variant="success" />
 * ```
 */
const ProgressBar: React.FC<ProgressBarProps> = ({
  label,
  value,
  variant = 'info',
  valueText,
  className = '',
  testId,
}) => {
  const clamped = Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0));

  return (
    <div
      {...getProgressAriaProps(label, clamped, 0, 100, valueText)}
      className={cn(
        'h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700',
        className
      )}
    >
      <div
        className={cn('h-full rounded-full transition-[width] duration-300', FILL_CLASSES[variant])}
        style={{ width: `${clamped}%` }}
        data-testid={testId}
      />
    </div>
  );
};

export default ProgressBar;
