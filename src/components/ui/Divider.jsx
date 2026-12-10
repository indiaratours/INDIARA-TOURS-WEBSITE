import './Divider.css';

/**
 * Reusable Divider Component
 * Subtle horizontal or vertical separator with optional center label.
 */
export default function Divider({
  orientation = 'horizontal',
  label = null,
  className = '',
  ...rest
}) {
  const classes = [
    'divider',
    `divider--${orientation}`,
    label ? 'divider--with-label' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} role="separator" aria-orientation={orientation} {...rest}>
      <span className="divider__line" />
      {label && <span className="divider__label">{label}</span>}
      {label && <span className="divider__line" />}
    </div>
  );
}

