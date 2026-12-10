import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Controller, useForm } from 'react-hook-form';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  // jsdom не измеряет элементы. Radix использует observer только для размера скрытого input.
  beforeEach(() => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = vi.fn();
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('supports Controller validation, keyboard selection and reset', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    function TestForm() {
      const { control, handleSubmit, reset } = useForm({ defaultValues: { enabled: false } });

      return (
        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="enabled"
            control={control}
            rules={{ validate: (value) => value || 'Select the option' }}
            render={({ field, fieldState }) => (
              <Checkbox
                label="Enable updates"
                name={field.name}
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                onBlur={field.onBlur}
                ref={field.ref}
                error={fieldState.error?.message}
              />
            )}
          />
          <button type="submit">Save</button>
          <button type="button" onClick={() => reset()}>
            Reset
          </button>
        </form>
      );
    }

    render(<TestForm />);

    const checkbox = screen.getByRole('checkbox', { name: 'Enable updates' });
    await user.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(checkbox).toHaveFocus());
    expect(screen.getByRole('alert')).toHaveTextContent('Select the option');
    expect(onSubmit).not.toHaveBeenCalled();

    await user.keyboard('[Space]');
    expect(checkbox).toBeChecked();
    await user.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
    expect(onSubmit.mock.calls[0][0]).toEqual({ enabled: true });

    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(checkbox).not.toBeChecked();
  });

  it('allows selecting an indeterminate checkbox through its label', async () => {
    const user = userEvent.setup();

    render(<Checkbox label="Select all" defaultChecked="indeterminate" />);

    const checkbox = screen.getByRole('checkbox', { name: 'Select all' });
    expect(checkbox).toHaveAttribute('aria-checked', 'mixed');
    await user.click(screen.getByText('Select all'));
    expect(checkbox).toBeChecked();
  });
});
