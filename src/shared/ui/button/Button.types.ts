import type { ComponentPropsWithRef, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text';

export type ButtonProps = ComponentPropsWithRef<'button'> & {
  /** Оформление кнопки. По умолчанию primary. */
  variant?: ButtonVariant;
  /** Уменьшает горизонтальные отступы до 12 px. По умолчанию false. */
  compact?: boolean;
  /** Растягивает кнопку на всю ширину. По умолчанию false. */
  fullWidth?: boolean;
  /** Декоративная иконка перед текстом, скрытая от скринридеров. */
  startIcon?: ReactNode;
  /** Декоративная иконка после текста, скрытая от скринридеров. */
  endIcon?: ReactNode;
};
