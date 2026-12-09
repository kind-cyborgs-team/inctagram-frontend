'use client';

import { Primitive } from '@radix-ui/react-primitive';
import type { ButtonProps } from './Button.types';
import styles from './Button.module.css';

/** Кнопка UI Kit. Для отправки формы явно задайте type="submit". */
export function Button({
  variant = 'primary',
  compact = false,
  fullWidth = false,
  startIcon,
  endIcon,
  children,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <Primitive.button
      {...props}
      type={type}
      className={[
        styles.button,
        styles[variant],
        compact && styles.compact,
        fullWidth && styles['full-width'],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {startIcon && (
        <span className={styles.icon} aria-hidden="true">
          {startIcon}
        </span>
      )}
      {children}
      {endIcon && (
        <span className={styles.icon} aria-hidden="true">
          {endIcon}
        </span>
      )}
    </Primitive.button>
  );
}
