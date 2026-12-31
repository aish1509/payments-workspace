import type { ComponentProps } from 'react';
import styles from './Button.module.css';

interface ButtonProps extends Omit<ComponentProps<'button'>, 'disabled'> {
  variant?: 'primary' | 'secondary';
  /** Shows that work is happening and ignores clicks, but keeps keyboard focus. */
  isBusy?: boolean;
  busyLabel?: string;
}

export function Button({
  variant = 'primary',
  type = 'button',
  isBusy = false,
  busyLabel = 'Working…',
  className = '',
  onClick,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      className={`${styles.button} ${styles[variant]} ${className}`}
      aria-disabled={isBusy}
      onClick={(event) => {
        // aria-disabled doesn't stop clicks by itself, or a submit button from submitting.
        if (isBusy) event.preventDefault();
        else onClick?.(event);
      }}
    >
      {isBusy ? busyLabel : children}
    </button>
  );
}
