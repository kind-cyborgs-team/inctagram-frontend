import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

function TestButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick}>
      Click me
    </button>
  );
}

describe('React component smoke test', () => {
  it('renders in jsdom and responds to a user click', async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();

    render(<TestButton onClick={onClick} />);

    const button = screen.getByRole('button', { name: 'Click me' });

    expect(button).toBeInTheDocument();
    await user.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });
});
