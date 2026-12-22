import React from 'react';
import { cn } from '../../utils/tailwindClassHelpers';

/** Props for the {@link Pagination} component. */
export interface PaginationProps {
  /** Accessible name for the navigation landmark */
  label: string;
  /** Current page, starting at 1 */
  currentPage: number;
  /** Number of pages; nothing renders for a single page */
  totalPages: number;
  /** Called with the requested page */
  onPageChange: (page: number) => void;
  /** Test ID for automated testing */
  testId?: string;
}

const BUTTON_CLASSES = cn(
  'min-h-11 min-w-11 rounded-md border px-md text-body font-medium transition-colors',
  'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700',
  'disabled:cursor-not-allowed disabled:opacity-50',
  'aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:text-white'
);

/**
 * Page navigation for long lists.
 *
 * @example
 * ```tsx
 * <Pagination label="Resource pages" currentPage={page} totalPages={5} onPageChange={setPage} />
 * ```
 */
const Pagination: React.FC<PaginationProps> = ({
  label,
  currentPage,
  totalPages,
  onPageChange,
  testId,
}) => {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label={label} data-testid={testId}>
      <ul className="flex flex-wrap justify-center gap-xs">
        <li>
          <button
            type="button"
            className={BUTTON_CLASSES}
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
          >
            Previous
          </button>
        </li>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
          <li key={page}>
            <button
              type="button"
              className={BUTTON_CLASSES}
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? 'page' : undefined}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            className={BUTTON_CLASSES}
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
          >
            Next
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
