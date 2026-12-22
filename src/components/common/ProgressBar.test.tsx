import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ProgressBar from './ProgressBar';

describe('ProgressBar', () => {
  it('exposes its label and value to assistive technology', () => {
    render(<ProgressBar label="Security score" value={75} valueText="High" />);

    const bar = screen.getByRole('progressbar', { name: 'Security score' });
    expect(bar).toHaveAttribute('aria-valuenow', '75');
    expect(bar).toHaveAttribute('aria-valuetext', 'High');
  });

  it.each([
    [-5, '0%'],
    [140, '100%'],
    [Number.NaN, '0%'],
  ])('clamps %s to %s', (value, width) => {
    render(<ProgressBar label="Score" value={value} testId="fill" />);

    expect(screen.getByTestId('fill')).toHaveStyle({ width });
  });

  it('uses the component color for CIA variants', () => {
    render(<ProgressBar label="Level" value={50} variant="confidentiality" testId="fill" />);

    expect(screen.getByTestId('fill')).toHaveClass('bg-purple-600');
  });
});
