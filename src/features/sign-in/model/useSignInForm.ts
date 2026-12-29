'use client';

import { isAxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useSignInMutation } from '../api/signInApi';
import type { SignInRequest } from './signIn.types';
import { EMAIL_PATTERN } from './signInValidation';

const INVALID_CREDENTIALS_MESSAGE = 'The email or password are incorrect';
const GENERIC_ERROR_MESSAGE = 'Unable to sign in. Please try again.';

export function useSignInForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const { mutateAsync: signIn, isPending } = useSignInMutation();

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    control,
    formState: { errors },
  } = useForm<SignInRequest>({
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const watchedValues = useWatch({ control });

  const clearServerAuthErrorHandler = (): void => {
    if (serverError) {
      setServerError(null);
    }
    if (errors.password?.type === 'server') {
      clearErrors('password');
    }
  };

  const signInSubmitHandler = async (values: SignInRequest): Promise<void> => {
    setServerError(null);

    try {
      const response = await signIn(values);

      if (!response?.accessToken) {
        setServerError(GENERIC_ERROR_MESSAGE);
        return;
      }

      if (typeof window !== 'undefined') {
        localStorage.setItem('accessToken', response.accessToken);
      }

      router.push('/');
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 401) {
        setError('password', {
          type: 'server',
          message: INVALID_CREDENTIALS_MESSAGE,
        });
        return;
      }

      setServerError(GENERIC_ERROR_MESSAGE);
    }
  };

  const emailValue = watchedValues.email ?? '';
  const passwordValue = watchedValues.password ?? '';
  const hasErrors = Object.keys(errors).length > 0;
  const isSubmitDisabled =
    isPending || !EMAIL_PATTERN.test(emailValue) || !passwordValue.trim() || hasErrors;

  return {
    register,
    handleSubmit,
    errors,
    serverError,
    isSubmitDisabled,
    signInSubmitHandler,
    clearServerAuthErrorHandler,
  };
}
