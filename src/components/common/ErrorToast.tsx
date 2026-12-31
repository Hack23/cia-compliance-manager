/**
 * # Error Toast Component
 *
 * Toast notification component for displaying transient error messages
 * that auto-dismiss after a timeout.
 *
 * ## Business Perspective
 * Provides non-intrusive error notifications for transient errors that don't
 * require immediate user action. Maintains workflow continuity while keeping
 * users informed of issues. Critical for user experience. 📢
 *
 * ## Technical Perspective
 * Lightweight toast notification component with auto-dismiss, manual dismiss,
 * and accessibility features. Designed for transient errors that shouldn't
 * block the entire UI.
 *
 * @packageDocumentation
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';

/**
 * Toast notification position
 */
export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

/**
 * Props for ErrorToast component
 */
export interface ErrorToastProps {
  /**
   * Error message to display
   */
  message: string;
  
  /**
   * Error title (optional)
   */
  title?: string;
  
  /**
   * Whether the toast is visible
   */
  isVisible: boolean;
  
  /**
   * Callback when toast is dismissed
   */
  onDismiss: () => void;
  
  /**
   * Auto-dismiss timeout in milliseconds
   * @default 5000
   */
  autoHideDuration?: number;
  
  /**
   * Toast position
   * @default 'top-right'
   */
  position?: ToastPosition;
  
  /**
   * Optional retry callback function
   * Aligns with ErrorMessage component API for consistency
   */
  retry?: () => void;
  
  /**
   * Optional test ID for automated testing
   */
  testId?: string;
}

/**
 * Get position classes for toast placement
 */
const getPositionClasses = (position: ToastPosition): string => {
  switch (position) {
    case 'top-left':
      return 'top-4 left-4';
    case 'top-center':
      return 'top-4 left-1/2 -translate-x-1/2';
    case 'top-right':
      return 'top-4 right-4';
    case 'bottom-left':
      return 'bottom-4 left-4';
    case 'bottom-center':
      return 'bottom-4 left-1/2 -translate-x-1/2';
    case 'bottom-right':
      return 'bottom-4 right-4';
    default:
      return 'top-4 right-4';
  }
};

/**
 * Error Toast Component
 *
 * Displays transient error notifications with auto-dismiss and optional retry.
 * Designed for errors that don't require blocking the entire UI.
 *
 * @example
 * ```tsx
 * // Basic error toast
 * <ErrorToast
 *   message="Failed to save changes"
 *   isVisible={showToast}
 *   onDismiss={() => setShowToast(false)}
 * />
 *
 * // Error toast with title and retry
 * <ErrorToast
 *   title="Network Error"
 *   message="Unable to connect to server"
 *   isVisible={showToast}
 *   onDismiss={() => setShowToast(false)}
 *   retry={() => retryOperation()}
 * />
 *
 * // Custom position and timeout
 * <ErrorToast
 *   message="Operation failed"
 *   isVisible={showToast}
 *   onDismiss={() => setShowToast(false)}
 *   position="bottom-center"
 *   autoHideDuration={10000}
 * />
 * ```
 */
export const ErrorToast: React.FC<ErrorToastProps> = ({
  message,
  title = 'Error',
  isVisible,
  onDismiss,
  autoHideDuration = 5000,
  position = 'top-right',
  retry,
  testId = 'error-toast',
}) => {
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);
  const dismissTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const handleDismiss = useCallback((): void => {
    setIsAnimatingOut(true);
    if (dismissTimerRef.current !== undefined) {
      clearTimeout(dismissTimerRef.current);
    }
    dismissTimerRef.current = setTimeout(() => {
      setIsAnimatingOut(false);
      onDismiss();
      dismissTimerRef.current = undefined;
    }, 300);
  }, [onDismiss]);

  // Cancel any pending dismiss animation timer on unmount.
  useEffect(() => {
    return () => {
      if (dismissTimerRef.current !== undefined) {
        clearTimeout(dismissTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible && autoHideDuration > 0) {
      const timer = setTimeout(() => {
        handleDismiss();
      }, autoHideDuration);

      return () => clearTimeout(timer);
    }
    return undefined;
  }, [isVisible, autoHideDuration, handleDismiss]);

  if (!isVisible && !isAnimatingOut) {
    return null;
  }

  const positionClasses = getPositionClasses(position);

  return (
    <div
      className={`fixed ${positionClasses} z-50 transform transition-all duration-300 ${
        isAnimatingOut ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}
      data-testid={testId}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      <div className="w-[28rem] max-w-[calc(100vw-2rem)] bg-white dark:bg-gray-800 rounded-lg shadow-lg border-l-4 border-red-500 dark:border-red-600 overflow-hidden">
        <div className="p-4">
          <div className="flex items-start">
            <div className="shrink-0">
              <svg
                className="h-6 w-6 text-red-500 dark:text-red-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="ml-3 flex-1">
              <h3
                className="text-sm font-semibold text-gray-900 dark:text-gray-100"
                data-testid={`${testId}-title`}
              >
                {title}
              </h3>
              <p
                className="mt-1 text-sm text-gray-700 dark:text-gray-300"
                data-testid={`${testId}-message`}
              >
                {message}
              </p>
            </div>
            <div className="ml-4 shrink-0">
              <button
                type="button"
                onClick={handleDismiss}
                className="-m-2 inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-gray-100"
                data-testid={`${testId}-close-button`}
                aria-label="Close notification"
              >
                <svg
                  className="h-5 w-5"
                  aria-hidden="true"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {retry && (
            <div className="mt-3">
              <button
                type="button"
                onClick={() => {
                  retry();
                  handleDismiss();
                }}
                className="inline-flex min-h-11 items-center rounded-md px-md text-body font-medium text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-900/30"
                data-testid={`${testId}-retry-button`}
                aria-label="Retry operation"
              >
                <svg
                  className="w-4 h-4 mr-1.5"
                  aria-hidden="true"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Retry
              </button>
            </div>
          )}
        </div>

        {autoHideDuration > 0 && isVisible && !isAnimatingOut && (
          <div className="h-1 bg-gray-200 dark:bg-gray-700 overflow-hidden">
            <div
              className="h-full bg-red-500 dark:bg-red-600"
              style={{
                animation: `progress ${autoHideDuration}ms linear`,
              }}
            />
          </div>
        )}
      </div>

      <style>{`
        @keyframes progress {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
      `}</style>
    </div>
  );
};

export default ErrorToast;
