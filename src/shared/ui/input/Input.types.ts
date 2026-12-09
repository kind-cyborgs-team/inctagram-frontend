import type { ComponentPropsWithRef, ReactNode } from 'react';

export type InputType = 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number';

export type InputProps = Omit<ComponentPropsWithRef<'input'>, 'children' | 'type'> & {
  /** Тип ввода. По умолчанию text. */
  type?: InputType;
  /** Видимая подпись. Без неё задайте aria-label или aria-labelledby. */
  label?: string;
  /** Ошибка заменяет подсказку и включает aria-invalid. */
  error?: string;
  /** Подсказка, связанная с полем через aria-describedby. */
  helperText?: string;
  /** Декоративная иконка слева, заменяет лупу в поисковом поле. */
  startIcon?: ReactNode;
  /** Декоративная иконка справа, заменяет переключатель пароля. */
  endIcon?: ReactNode;
  /** Переключатель видимости пароля. По умолчанию true. */
  showPasswordToggle?: boolean;
  /** Растягивает контейнер вместе с подписью и сообщением. По умолчанию false. */
  fullWidth?: boolean;
};
