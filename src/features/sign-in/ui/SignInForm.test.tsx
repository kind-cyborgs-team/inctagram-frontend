import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { beforeEach, describe, expect, it, vi } from 'vitest';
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
  });

  it('sends credentials to /auth/login and redirects to / on success', async () => {
    const user = userEvent.setup();
    const postSpy = vi.spyOn(baseApi, 'post').mockResolvedValueOnce({
      data: { accessToken: 'token-123' },
    });

    renderSignInForm();

    await user.type(screen.getByLabelText('Email'), 'user@example.com');
    await user.type(screen.getByLabelText('Password'), 'Secret123!');
    await user.click(screen.getByRole('button', { name: 'Sign In' }));

    await waitFor(() => {
      expect(postSpy).toHaveBeenCalledWith('/auth/login', {
        email: 'user@example.com',
        password: 'Secret123!',
      });
    });

    await waitFor(() => {
      expect(pushMock).toHaveBeenCalledWith('/');
    });
  });

  it('displays error message when API returns 401', async () => {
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

    await user.type(screen.getByLabelText('Email'), 'wrong@example.com');
    await user.type(screen.getByLabelText('Password'), 'WrongPass1!');
    await user.click(screen.getByRole('button', { name: 'Sign In' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'The email or password are incorrect',
    );
    expect(pushMock).not.toHaveBeenCalled();
  });
});
