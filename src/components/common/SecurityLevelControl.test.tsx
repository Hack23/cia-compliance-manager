import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import SecurityLevelControl, { type SecurityLevelControlProps } from './SecurityLevelControl';

const renderControl = (
  props: Partial<SecurityLevelControlProps> = {}
): Pick<SecurityLevelControlProps, 'onChange' | 'onViewDetails'> => {
  const handlers = { onChange: vi.fn(), onViewDetails: vi.fn() };
  render(
    <SecurityLevelControl
      component="integrity"
      level="Low"
      summary="Manual validation"
      isActive={false}
      isUpdated={false}
      {...handlers}
      {...props}
    />
  );
  return handlers;
};

describe('SecurityLevelControl', () => {
  it('labels and describes the select', () => {
    renderControl();

    const select = screen.getByRole('combobox', { name: 'Integrity' });
    expect(select).toHaveValue('Low');
    expect(select).toHaveAccessibleDescription('Manual validation');
    expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual([
      'None',
      'Low',
      'Moderate',
      'High',
      'Very High',
    ]);
  });

  it('reports the component with each change', async () => {
    const { onChange, onViewDetails } = renderControl();

    await userEvent.selectOptions(screen.getByRole('combobox'), 'Very High');
    await userEvent.click(screen.getByRole('button', { name: 'View details for Integrity' }));

    expect(onChange).toHaveBeenCalledWith('integrity', 'Very High');
    expect(onViewDetails).toHaveBeenCalledWith('integrity');
  });

  it('marks the active and updated states', () => {
    renderControl({ isActive: true, isUpdated: true });

    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/Updated/)).toBeInTheDocument();
  });
});
