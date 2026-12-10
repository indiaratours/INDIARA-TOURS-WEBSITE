import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import './Button.css';

/**
 * Reusable Button Component - India con Sky
 * Supports primary (neon lime), secondary (navy surface), outline, and ghost variants.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  disabled = false,
  leftIcon = null,
  rightIcon = null,
  to,
  href,
  type = 'button',
  className = '',
  onClick,
  ...rest
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full-width' : '',
    isLoading ? 'btn--loading' : '',
    disabled ? 'btn--disabled' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {isLoading ? (
        <span className="btn__spinner" aria-hidden="true">
          <Loader2 className="spinner-icon" size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} />
        </span>
      ) : leftIcon ? (
        <span className="btn__icon btn__icon--left" aria-hidden="true">
          {leftIcon}
        </span>
      ) : null}

      <span className="btn__text">{children}</span>

      {!isLoading && rightIcon ? (
        <span className="btn__icon btn__icon--right" aria-hidden="true">
          {rightIcon}
        </span>
      ) : null}
    </>
  );

  // Render as React Router Link
  if (to && !disabled) {
    return (
      <Link to={to} className={classes} aria-busy={isLoading} {...rest}>
        {content}
      </Link>
    );
  }

  // Render as standard anchor tag
  if (href && !disabled) {
    return (
      <a href={href} className={classes} aria-busy={isLoading} {...rest}>
        {content}
      </a>
    );
  }

  // Render as standard button
  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      onClick={onClick}
      {...rest}
    >
      {content}
    </button>
  );
}

