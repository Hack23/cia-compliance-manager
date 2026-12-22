import React from 'react';
import { CIA_COMPONENT_ICONS } from '../../constants/uiConstants';
import { CIA_TEST_IDS, SECURITY_LEVEL_WIDGET_IDS } from '../../constants/testIds';
import type { CIAComponent, SecurityLevel } from '../../types/cia';
import { CIA_COMPONENT_LABELS, getCIAColors } from '../../utils/ciaColorUtils';
import { cn } from '../../utils/tailwindClassHelpers';

/** Selectable security levels, weakest first. */
const LEVEL_OPTIONS: readonly SecurityLevel[] = [
  'None',
  'Low',
  'Moderate',
  'High',
  'Very High',
];

const SELECT_TEST_IDS: Record<CIAComponent, string> = {
  confidentiality: CIA_TEST_IDS.CONFIDENTIALITY_SELECT,
  integrity: CIA_TEST_IDS.INTEGRITY_SELECT,
  availability: CIA_TEST_IDS.AVAILABILITY_SELECT,
};

/** Props for the {@link SecurityLevelControl} component. */
export interface SecurityLevelControlProps {
  /** CIA component this control configures */
  component: CIAComponent;
  /** Currently selected level */
  level: SecurityLevel;
  /** One-line explanation of what the selected level means */
  summary: string;
  /** Whether this component's details are currently shown */
  isActive: boolean;
  /** Whether this was the most recently changed component */
  isUpdated: boolean;
  /** Called when the user picks another level */
  onChange: (component: CIAComponent, level: SecurityLevel) => void;
  /** Called when the user asks for this component's details */
  onViewDetails: (component: CIAComponent) => void;
}

/**
 * Labelled security level selector for a single CIA component.
 */
const SecurityLevelControl: React.FC<SecurityLevelControlProps> = ({
  component,
  level,
  summary,
  isActive,
  isUpdated,
  onChange,
  onViewDetails,
}) => {
  const label = CIA_COMPONENT_LABELS[component];
  const colors = getCIAColors(component);
  const selectId = `${component}-select`;
  const summaryId = `${component}-select-summary`;

  return (
    <div
      className={cn('security-level-control-card min-w-0 rounded-md p-md', colors.bg, colors.border)}
      data-testid={SECURITY_LEVEL_WIDGET_IDS.section(component)}
    >
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <label
          htmlFor={selectId}
          className={cn('flex items-center gap-xs text-body font-semibold', colors.text)}
        >
          <span aria-hidden="true">{CIA_COMPONENT_ICONS[component]}</span>
          {label}
        </label>
        <select
          id={selectId}
          aria-describedby={summaryId}
          className="min-h-11 min-w-36 rounded-md border border-gray-400 bg-white px-sm text-body font-medium text-gray-900 hover:border-gray-600 dark:border-gray-500 dark:bg-gray-900 dark:text-gray-100 dark:hover:border-gray-300"
          value={level}
          onChange={(event) => onChange(component, event.target.value as SecurityLevel)}
          data-testid={SELECT_TEST_IDS[component]}
        >
          {LEVEL_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-xs flex flex-wrap items-center justify-between gap-x-sm">
        <p
          id={summaryId}
          className="text-caption text-gray-700 dark:text-gray-300"
          data-testid={SECURITY_LEVEL_WIDGET_IDS.label(`${component}-summary`)}
        >
          {summary}
          {isUpdated && (
            <span
              className="ml-sm font-medium text-green-800 dark:text-green-300"
              data-testid={SECURITY_LEVEL_WIDGET_IDS.label(`${component}-changed`)}
            >
              ✓ Updated
            </span>
          )}
        </p>
        <button
          type="button"
          aria-pressed={isActive}
          className={cn(
            'min-h-11 text-caption font-semibold underline-offset-4 hover:underline aria-pressed:underline',
            colors.text
          )}
          onClick={() => onViewDetails(component)}
          data-testid={SECURITY_LEVEL_WIDGET_IDS.button(`${component}-details`)}
        >
          View details{' '}
          <span className="sr-only">for {label}</span>
        </button>
      </div>
    </div>
  );
};

export default SecurityLevelControl;
