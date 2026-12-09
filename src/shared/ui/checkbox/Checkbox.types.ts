import type * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import type { ComponentPropsWithRef } from 'react';

export type CheckboxCheckedState = NonNullable<
  ComponentPropsWithRef<typeof CheckboxPrimitive.Root>['checked']
>;

export type CheckboxProps = Omit<
  ComponentPropsWithRef<typeof CheckboxPrimitive.Root>,
  'asChild' | 'children' | 'type'
> & {
  /** Видимая подпись. Без неё задайте aria-label или aria-labelledby. */
  label?: string;
  /** Подсказка, связанная с чекбоксом через aria-describedby. */
  helperText?: string;
  /** Ошибка заменяет подсказку и включает aria-invalid. */
  error?: string;
  /** Растягивает контейнер, сохраняя размер чекбокса. По умолчанию false. */
  fullWidth?: boolean;
};
