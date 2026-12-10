import './ContentGrid.css';

/**
 * Reusable ContentGrid Component
 * Configurable responsive grid layout for tour packages, reviews, features, and cards.
 */
export default function ContentGrid({
  children,
  cols = 3,
  gap = 'md',
  className = '',
  as: Component = 'div',
  ...rest
}) {
  const classes = [
    'content-grid',
    `content-grid--cols-${cols}`,
    `content-grid--gap-${gap}`,
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...rest}>
      {children}
    </Component>
  );
}

