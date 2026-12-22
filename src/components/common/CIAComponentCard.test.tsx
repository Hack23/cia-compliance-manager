import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CIAComponentCard from './CIAComponentCard';

describe('CIAComponentCard', () => {
  it.each([
    ['confidentiality', 'Confidentiality', 'border-purple-500'],
    ['integrity', 'Integrity', 'border-green-500'],
    ['availability', 'Availability', 'border-blue-500'],
  ] as const)('shows the name and color of %s', (component, name, borderClass) => {
    render(<CIAComponentCard component={component} testId="card" />);

    expect(screen.getByRole('heading', { level: 4, name })).toBeInTheDocument();
    expect(screen.getByTestId('card')).toHaveClass(borderClass);
  });

  it('renders a custom title, heading level, badge, and content', () => {
    render(
      <CIAComponentCard
        component="integrity"
        title="Integrity (High)"
        headingLevel="h3"
        badge={<span>Badge</span>}
      >
        Content
      </CIAComponentCard>
    );

    expect(screen.getByRole('heading', { level: 3, name: 'Integrity (High)' })).toBeInTheDocument();
    expect(screen.getByText('Badge')).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });
});
