'use client';

import Link from 'next/link';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Typography } from '@/shared/ui/typography';
import { useSignInForm } from '../model/useSignInForm';
import { EMAIL_PATTERN } from '../model/signInValidation';
import { GitHubIcon, GoogleIcon } from './OAuthIcons';
import styles from './SignInForm.module.css';

export function SignInForm() {
  const {
    register,
    handleSubmit,
    errors,
    serverError,
    isSubmitDisabled,
    signInSubmitHandler,
    clearServerAuthErrorHandler,
  } = useSignInForm();

  return (
    <section className={styles.card}>
      <Typography as="h1" variant="h1" className={styles.title}>
        Sign In
      </Typography>

      <div className={styles.oauth}>
        <button type="button" className={styles['oauth-button']} aria-label="Sign in with Google">
          <GoogleIcon />
        </button>

        <button type="button" className={styles['oauth-button']} aria-label="Sign in with GitHub">
          <GitHubIcon />
        </button>
      </div>

      <form className={styles.form} onSubmit={handleSubmit(signInSubmitHandler)} noValidate>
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
                value: EMAIL_PATTERN,
                message: 'The email must match the format example@example.com',
              },
              onChange: clearServerAuthErrorHandler,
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
              onChange: clearServerAuthErrorHandler,
            })}
          />
        </div>

        <div className={styles['forgot-wrapper']}>
          <Link href="/forgot-password" className={styles['forgot-link']}>
            Forgot Password
          </Link>
        </div>

        {serverError && (
          <p className={styles['server-error']} role="alert">
            {serverError}
          </p>
        )}

        <Button
          type="submit"
          fullWidth
          disabled={isSubmitDisabled}
          className={styles['submit-button']}
        >
          Sign In
        </Button>
      </form>

      <div className={styles.footer}>
        <Typography as="p" className={styles['footer-text']}>
          Don&apos;t have an account?
        </Typography>

        <Link href="/sign-up" className={styles['sign-up-link']}>
          Sign Up
        </Link>
      </div>
    </section>
  );
}
