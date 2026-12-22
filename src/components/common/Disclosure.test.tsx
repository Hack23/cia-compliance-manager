import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Disclosure from './Disclosure';

describe('Disclosure', () => {
  it('toggles its content by mouse and keyboard', async () => {
    const user = userEvent.setup();
    render(<Disclosure title="Advanced">Hidden text</Disclosure>);
    const button = screen.getByRole('button', { name: 'Advanced' });

    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByText('Hidden text')).not.toBeVisible();

    await user.click(button);
    expect(screen.getByText('Hidden text')).toBeVisible();

    await user.keyboard('{Enter}');
    expect(screen.getByText('Hidden text')).not.toBeVisible();
  });

  it('links the button to the panel it controls', () => {
    render(<Disclosure title="Advanced" defaultExpanded panelTestId="panel">Text</Disclosure>);

    expect(screen.getByRole('button')).toHaveAttribute(
      'aria-controls',
      screen.getByTestId('panel').id
    );
  });

  it('leaves the state to the parent when controlled', async () => {
    const onToggle = vi.fn();
    render(
      <Disclosure title="Advanced" expanded={false} onToggle={onToggle} headingLevel="h4">
        Text
      </Disclosure>
    );

    await userEvent.click(screen.getByRole('button'));

    expect(onToggle).toHaveBeenCalledWith(true);
    expect(screen.getByText('Text')).not.toBeVisible();
    expect(screen.getByRole('heading', { level: 4 })).toBeInTheDocument();
  });
});
