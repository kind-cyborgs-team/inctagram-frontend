import type { ComponentPropsWithRef, ReactNode } from 'react';

export type TypographyVariant =
  | 'large'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'text-16'
  | 'text-16-bold'
  | 'text-14'
  | 'text-14-medium'
  | 'text-14-bold'
  | 'small'
  | 'small-semibold'
  | 'link'
  | 'small-link';

export type TypographyElement =
  | 'p'
  | 'span'
  | 'div'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'a'
  | 'label'
  | 'strong'
  | 'em'
  | 'small';

/** as можно опустить только для p. Для остальных тегов он обязателен. */
export type TypographyProps<T extends TypographyElement = 'p'> = T extends TypographyElement
  ? {
      /** Текстовый стиль UI Kit. По умолчанию text-16. */
      variant?: TypographyVariant;
      children?: ReactNode;
      className?: string;
    } & (T extends 'p' ? { as?: T } : { as: T }) &
      Omit<ComponentPropsWithRef<T>, 'as' | 'variant' | 'children' | 'className'>
  : never;
