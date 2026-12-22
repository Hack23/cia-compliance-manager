import React, { useId, useState } from 'react';
import { cn } from '../../utils/tailwindClassHelpers';

/** Props for the {@link Disclosure} component. */
export interface DisclosureProps {
  /** Button text */
  title: React.ReactNode;
  /** Content revealed when expanded */
  children: React.ReactNode;
  /** Decorative icon shown before the title */
  icon?: React.ReactNode;
  /** Whether an uncontrolled disclosure starts expanded */
  defaultExpanded?: boolean;
  /** Controlled expanded state; pair it with `onToggle` */
  expanded?: boolean;
  /** Called with the requested state when the button is pressed */
  onToggle?: (expanded: boolean) => void;
  /** Heading level wrapping the button, so the section stays in the outline */
  headingLevel?: 'h3' | 'h4' | 'h5';
  /** Additional classes for the wrapper */
  className?: string;
  /** Test ID for the wrapper */
  testId?: string;
  /** Test ID for the toggle button */
  buttonTestId?: string;
  /** Test ID for the content panel */
  panelTestId?: string;
}

/**
 * Expandable section following the WAI-ARIA disclosure pattern.
 *
 * Uses a native button, so Enter and Space work without custom key handling.
 *
 * @example
 * ```tsx
 * <Disclosure title="Advanced details" icon="🛠️">
 *   <p>Hidden until expanded</p>
 * </Disclosure>
 * ```
 */
const Disclosure: React.FC<DisclosureProps> = ({
  title,
  children,
  icon,
  defaultExpanded = false,
  expanded,
  onToggle,
  headingLevel: Heading = 'h3',
  className = '',
  testId,
  buttonTestId,
  panelTestId,
}) => {
  const id = useId();
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const isExpanded = expanded ?? internalExpanded;

  const handleClick = (): void => {
    setInternalExpanded(!isExpanded);
    onToggle?.(!isExpanded);
  };

  return (
    <div
      className={cn('overflow-hidden rounded-md border', className)}
      data-testid={testId}
    >
      <Heading>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={isExpanded}
          aria-controls={`${id}-panel`}
          onClick={handleClick}
          data-testid={buttonTestId}
          className="flex min-h-11 w-full items-center justify-between gap-sm px-md py-sm text-left text-body font-semibold text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 focus-visible:-outline-offset-2 transition-colors"
        >
          <span className="flex min-w-0 items-center gap-sm">
            {icon && <span aria-hidden="true">{icon}</span>}
            {title}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className={cn(
              'h-4 w-4 shrink-0 text-gray-500 dark:text-gray-400 transition-transform',
              isExpanded && 'rotate-180'
            )}
          >
            <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" />
          </svg>
        </button>
      </Heading>
      <div
        id={`${id}-panel`}
        role="group"
        aria-labelledby={`${id}-button`}
        aria-hidden={!isExpanded}
        hidden={!isExpanded}
        data-testid={panelTestId}
        className="p-md"
      >
        {children}
      </div>
    </div>
  );
};

export default Disclosure;
