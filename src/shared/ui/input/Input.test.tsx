import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { FormEvent } from 'react';
import { useForm } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import { Input } from './Input';

describe('Input', () => {
  it('registers the native input with React Hook Form and focuses it on validation failure', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    function TestForm() {
      const { register, handleSubmit } = useForm({ defaultValues: { title: '' } });

      return (
        <form onSubmit={handleSubmit(onSubmit)}>
          <Input label="Title" {...register('title', { required: true })} />
          <button type="submit">Save</button>
        </form>
      );
    }

    render(<TestForm />);

    const input = screen.getByRole('textbox', { name: 'Title' });
    await user.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(input).toHaveFocus());
    expect(onSubmit).not.toHaveBeenCalled();

    await user.type(input, 'New title');
    await user.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
    expect(onSubmit.mock.calls[0][0]).toEqual({ title: 'New title' });
  });

  it('toggles password visibility without losing the value or submitting the form', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());

    render(
      <form onSubmit={onSubmit}>
        <Input type="password" label="Password" defaultValue="example-value" />
      </form>,
    );

    const input = screen.getByLabelText('Password');
    await user.click(screen.getByRole('button', { name: 'Показать пароль' }));
    expect(input).toHaveAttribute('type', 'text');
    expect(input).toHaveValue('example-value');
    await user.click(screen.getByRole('button', { name: 'Скрыть пароль' }));
    expect(input).toHaveAttribute('type', 'password');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('preserves external descriptions and replaces the helper with the error', () => {
    render(
      <>
        <p id="external-description">External description</p>
        <Input
          id="title"
          label="Title"
          helperText="Helper"
          error="Required field"
          aria-describedby="external-description"
        />
      </>,
    );

    expect(screen.getByRole('textbox', { name: 'Title' })).toHaveAttribute(
      'aria-describedby',
      'external-description title-message',
    );
    expect(screen.getByRole('textbox', { name: 'Title' })).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Required field');
    expect(screen.queryByText('Helper')).not.toBeInTheDocument();
  });
});
