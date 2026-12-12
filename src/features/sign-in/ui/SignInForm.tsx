'use client';

import { isAxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Typography } from '@/shared/ui/typography';
import { useSignInMutation } from '../api/signInApi';
import type { SignInRequest } from '../model/signIn.types';
import styles from './SignInForm.module.css';

const INVALID_CREDENTIALS_MESSAGE = 'The email or password are incorrect';

export function SignInForm() {
  const router = useRouter();
  const [authError, setAuthError] = useState<string | null>(null);
  const { mutateAsync: signIn, isPending } = useSignInMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInRequest>({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values: SignInRequest) => {
    setAuthError(null);

    try {
      const response = await signIn(values);

      if (response?.accessToken && typeof window !== 'undefined') {
        localStorage.setItem('accessToken', response.accessToken);
      }

      router.push('/');
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 401) {
        setAuthError(INVALID_CREDENTIALS_MESSAGE);
      }
    }
  };

  return (
    <section className={styles.card}>
      <Typography as="h1" variant="h1" className={styles.title}>
        Sign In
      </Typography>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className={styles.fields}>
          <Input
            label="Email"
            type="email"
            placeholder="Epam@epam.com"
            autoComplete="email"
            fullWidth
            error={errors.email?.message}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'The email must match the format example@example.com',
              },
            })}
          />

          <Input
            label="Password"
            type="password"
            placeholder="**********"
            autoComplete="current-password"
            fullWidth
            error={errors.password?.message}
            {...register('password', {
              required: 'Password is required',
            })}
          />
        </div>

        {authError && (
          <p className={styles.error} role="alert">
            {authError}
          </p>
        )}

        <Button type="submit" fullWidth disabled={isPending}>
          Sign In
        </Button>
      </form>
    </section>
  );
}
