import { createElement } from 'react';
import type { TypographyElement, TypographyProps } from './Typography.types';
import styles from './Typography.module.css';

/**
 * Статическая типографика UI Kit, доступная в серверных и клиентских компонентах.
 * as вне условного типа сохраняет вывод T по переданному HTML-тегу.
 */
export function Typography<T extends TypographyElement = 'p'>({
  as,
  variant = 'text-16',
  children,
  className,
  ...props
}: { as?: T } & TypographyProps<T>) {
  return createElement(
    as ?? 'p',
    {
      ...props,
      className: [styles.typography, styles[variant], className].filter(Boolean).join(' '),
    },
    children,
  );
}
