import React from 'react';
import { CIA_COMPONENT_ICONS } from '../../constants/uiConstants';
import type { CIAComponent } from '../../types/cia';
import { CIA_COMPONENT_LABELS, getCIAColors } from '../../utils/ciaColorUtils';
import { cn } from '../../utils/tailwindClassHelpers';

/** Props for the {@link CIAComponentCard} component. */
export interface CIAComponentCardProps {
  /** CIA component that sets the card's color, icon, and default title */
  component: CIAComponent;
  /** Heading text; defaults to the component name */
  title?: string;
  /** Element shown at the end of the header row, typically a level badge */
  badge?: React.ReactNode;
  /** Card content */
  children?: React.ReactNode;
  /** Heading element, chosen to fit the surrounding outline */
  headingLevel?: 'h3' | 'h4' | 'h5';
  /** Additional classes for the card */
  className?: string;
  /** Test ID for automated testing */
  testId?: string;
}

/**
 * Card for one CIA component, with the same color and icon in every widget.
 *
 * Confidentiality is purple, integrity green, and availability blue, so users
 * can follow one component across the dashboard.
 */
const CIAComponentCard: React.FC<CIAComponentCardProps> = ({
  component,
  title = CIA_COMPONENT_LABELS[component],
  badge,
  children,
  headingLevel: Heading = 'h4',
  className = '',
  testId,
}) => {
  const colors = getCIAColors(component);

  return (
    <div
      className={cn('min-w-0 rounded-md p-md', colors.bg, colors.border, className)}
      data-testid={testId}
    >
      <div className="flex flex-wrap items-center justify-between gap-xs">
        <Heading className={cn('flex items-center gap-xs text-body font-semibold', colors.text)}>
          <span aria-hidden="true">{CIA_COMPONENT_ICONS[component]}</span>
          <span>{title}</span>
        </Heading>
        {badge}
      </div>
      {children && <div className="mt-sm">{children}</div>}
    </div>
  );
};

export default CIAComponentCard;
