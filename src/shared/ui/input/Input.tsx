'use client';

import { Primitive } from '@radix-ui/react-primitive';
import { useId, useState } from 'react';
import type { InputProps } from './Input.types';
import styles from './Input.module.css';

/** Поле UI Kit. Нативные атрибуты, события, className и ref передаются input. */
export function Input({
  type = 'text',
  label,
  error,
  helperText,
  startIcon,
  endIcon,
  showPasswordToggle = true,
  fullWidth = false,
  id,
  className,
  disabled,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const message = error || helperText;
  const messageId = `${inputId}-message`;
  const invalid =
    Boolean(error) ||
    (ariaInvalid !== undefined && ariaInvalid !== false && ariaInvalid !== 'false');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const hasPasswordToggle = type === 'password' && showPasswordToggle && endIcon == null;
  const inputType = hasPasswordToggle && passwordVisible ? 'text' : type;

  return (
    <div
      className={[
        styles.field,
        type === 'search' && styles.search,
        fullWidth && styles['full-width'],
      ]
        .filter(Boolean)
        .join(' ')}
      data-invalid={invalid || undefined}
    >
      {label && (
        <Primitive.label className={styles.label} htmlFor={inputId}>
          {label}
        </Primitive.label>
      )}
      <div className={styles.control}>
        {(startIcon != null || type === 'search') && (
          <span className={styles['start-icon']} aria-hidden="true">
            {startIcon ?? <span className={styles['search-icon']} />}
          </span>
        )}
        <Primitive.input
          {...props}
          id={inputId}
          type={inputType}
          disabled={disabled}
          aria-invalid={error ? true : ariaInvalid}
          aria-describedby={
            [describedBy, message && messageId].filter(Boolean).join(' ') || undefined
          }
          className={[styles.input, className].filter(Boolean).join(' ')}
        />
        {endIcon != null && (
          <span className={styles['end-icon']} aria-hidden="true">
            {endIcon}
          </span>
        )}
        {hasPasswordToggle && (
          <Primitive.button
            type="button"
            className={styles['visibility-button']}
            disabled={disabled}
            aria-label={passwordVisible ? 'Скрыть пароль' : 'Показать пароль'}
            aria-pressed={passwordVisible}
            aria-controls={inputId}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => setPasswordVisible((visible) => !visible)}
          >
            <span className={styles['eye-icon']} aria-hidden="true" />
          </Primitive.button>
        )}
      </div>
      {message && (
        <p
          id={messageId}
          className={error ? styles.error : styles.helper}
          role={error ? 'alert' : undefined}
        >
          {message}
        </p>
      )}
    </div>
  );
}
