import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { baseApi } from '@/shared/api';
import { SignInForm } from './SignInForm';

const pushMock = vi.fn();

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: pushMock,
  }),
}));

function renderSignInForm() {
  const queryClient = new QueryClient({
    defaultOptions: {
      mutations: { retry: false },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <SignInForm />
    </QueryClientProvider>,
  );
}

describe('SignInForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('keeps Sign In button disabled when fields are empty or invalid and validates on blur', async () => {
    const user = userEvent.setup();
    renderSignInForm();

    const submitButton = screen.getByRole('button', { name: 'Sign In' });
    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Password');

    expect(submitButton).toBeDisabled();

    await user.type(passwordInput, 'Secret123!');
    await user.type(emailInput, 'invalid-email');

    expect(submitButton).toBeDisabled();
    expect(screen.queryByText('The email must match the format example@example.com')).toBeNull();

    await user.click(passwordInput);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'The email must match the format example@example.com',
    );
    expect(submitButton).toBeDisabled();
  });

  it('sends credentials to /auth/login and redirects to / on success', async () => {
    const user = userEvent.setup();
    const postSpy = vi.spyOn(baseApi, 'post').mockResolvedValueOnce({
      data: { accessToken: 'token-123' },
    });

    renderSignInForm();

    const submitButton = screen.getByRole('button', { name: 'Sign In' });
    await user.type(screen.getByLabelText('Email'), 'user@example.com');
    await user.type(screen.getByLabelText('Password'), 'Secret123!');

    await waitFor(() => {
      expect(submitButton).toBeEnabled();
    });

    await user.click(submitButton);

    await waitFor(() => {
      expect(postSpy).toHaveBeenCalledWith('/auth/login', {
        email: 'user@example.com',
        password: 'Secret123!',
      });
    });

    expect(localStorage.getItem('accessToken')).toBe('token-123');

    await waitFor(() => {
      expect(pushMock).toHaveBeenCalledWith('/');
    });
  });

  it('highlights Password input and displays error message below it when API returns 401', async () => {
    const user = userEvent.setup();
    const unauthorizedError = new AxiosError('Unauthorized', '401', undefined, undefined, {
      status: 401,
      statusText: 'Unauthorized',
      headers: {},
      config: {} as InternalAxiosRequestConfig,
      data: {},
    });

    vi.spyOn(baseApi, 'post').mockRejectedValueOnce(unauthorizedError);

    renderSignInForm();

    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Password');
    const submitButton = screen.getByRole('button', { name: 'Sign In' });

    await user.type(emailInput, 'wrong@example.com');
    await user.type(passwordInput, 'WrongPass1!');

    await waitFor(() => {
      expect(submitButton).toBeEnabled();
    });

    await user.click(submitButton);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'The email or password are incorrect',
    );
    expect(passwordInput).toHaveAttribute('aria-invalid', 'true');
    expect(pushMock).not.toHaveBeenCalled();
  });

  it('does not redirect when a successful response has no access token', async () => {
    const user = userEvent.setup();
    vi.spyOn(baseApi, 'post').mockResolvedValueOnce({ data: {} });

    renderSignInForm();

    await user.type(screen.getByLabelText('Email'), 'user@example.com');
    await user.type(screen.getByLabelText('Password'), 'Secret123!');
    await user.click(screen.getByRole('button', { name: 'Sign In' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Unable to sign in. Please try again.',
    );
    expect(pushMock).not.toHaveBeenCalled();
    expect(localStorage.getItem('accessToken')).toBeNull();
  });
});
