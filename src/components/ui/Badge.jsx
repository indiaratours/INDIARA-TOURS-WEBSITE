import './Badge.css';

/**
 * Reusable Badge / Chip Component
 * Used for trip styles, statuses, labels, and metadata chips.
 */
export default function Badge({
  children,
  variant = 'accent',
  size = 'md',
  hasDot = false,
  icon = null,
  className = '',
  ...rest
}) {
  const classes = ['badge', `badge--${variant}`, `badge--${size}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} {...rest}>
      {hasDot && <span className="badge__dot" aria-hidden="true" />}
      {icon && (
        <span className="badge__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </span>
  );
}

