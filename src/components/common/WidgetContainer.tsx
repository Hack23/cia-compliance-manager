import React, { useId } from 'react';
import { cn } from '../../utils/tailwindClassHelpers';

export interface WidgetContainerProps {
  title: string;
  children: React.ReactNode;
  isLoading?: boolean;
  loading?: boolean;
  error?: string | null | Error;
  className?: string;
  testId?: string;
  errorContent?: React.ReactNode;
  icon?: string | React.ReactNode;
  actions?: React.ReactNode;
}

/**
 * Build a state-specific test ID, e.g. `widget-container-error-my-widget`.
 */
function buildTestId(prefix: string, testId?: string): string {
  return testId ? `${prefix}-${testId}` : prefix;
}

/**
 * Container component for dashboard widgets
 * 
 * ## Business Perspective
 * 
 * This component provides a consistent presentation for all security dashboard
 * widgets, with standardized loading, error states, and styling. Consistency
 * in presentation helps users navigate security information more effectively. 🎨
 *
 * ## Accessibility
 *
 * Each widget is a landmark region named by its own `h2` title. The body is
 * focusable so keyboard users can scroll it when its content overflows.
 */
const WidgetContainer: React.FC<WidgetContainerProps> = ({
  title,
  children,
  isLoading = false,
  loading = false,
  error = null,
  className = '',
  testId,
  errorContent,
  icon,
  actions
}) => {
  const titleId = useId();
  const isLoadingState = isLoading || loading;
  const errorMessage = error instanceof Error ? error.message : error;

  let containerTestId = buildTestId('widget-container', testId);
  if (error) {
    containerTestId = buildTestId('widget-container-error', testId);
  } else if (isLoadingState) {
    containerTestId = buildTestId('widget-container-loading-container', testId);
  }

  const renderBody = (): React.ReactNode => {
    if (errorMessage) {
      return (
        <div role="alert">
          <p
            className="text-error-dark dark:text-error-light"
            data-testid={buildTestId('test-widget-error', testId)}
          >
            {errorMessage}
          </p>
          {errorContent && <div className="mt-sm">{errorContent}</div>}
        </div>
      );
    }

    if (isLoadingState) {
      return (
        <div role="status" className="flex min-h-32 items-center justify-center">
          <div
            className="animate-spin rounded-full h-8 w-8 border-2 border-gray-200 dark:border-gray-700 border-t-primary dark:border-t-primary-light"
            data-testid={buildTestId('widget-spinner', testId)}
          />
          <span className="sr-only">Loading</span>
        </div>
      );
    }

    return children;
  };

  return (
    <div
      role="region"
      aria-labelledby={titleId}
      aria-busy={isLoadingState && !errorMessage ? true : undefined}
      className={cn('widget-container', errorMessage && 'widget-error border-error', className)}
      data-testid={containerTestId}
    >
      <div className="widget-header">
        <h2
          id={titleId}
          className="flex min-w-0 items-center gap-sm text-body-lg font-semibold text-gray-900 dark:text-gray-100"
        >
          {errorMessage ? (
            <span aria-hidden="true">⚠️</span>
          ) : (
            icon && <span aria-hidden="true">{icon}</span>
          )}
          {title}
        </h2>
        {actions && <div className="widget-actions shrink-0">{actions}</div>}
      </div>
      {/* tabIndex makes the scroll area reachable by keyboard (WCAG 2.1.1);
          a scrollable region legitimately needs a focus stop even though
          it is not itself an interactive widget. */}
      {/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- keyboard-scrollable region (WCAG 2.1.1) */}
      <div
        className="widget-body"
        tabIndex={0}
        role="group"
        aria-label={`${title} content`}
      >
        {renderBody()}
      </div>
      {/* eslint-enable jsx-a11y/no-noninteractive-tabindex */}
    </div>
  );
};

export default WidgetContainer;
