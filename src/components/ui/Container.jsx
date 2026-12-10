import './Container.css';

/**
 * Reusable Container Component
 * Enforces consistent max-width and responsive horizontal padding.
 */
export default function Container({
  children,
  size = 'xl',
  className = '',
  as: Component = 'div',
  ...rest
}) {
  const classes = ['container', `container--${size}`, className].filter(Boolean).join(' ');

  return (
    <Component className={classes} {...rest}>
      {children}
    </Component>
  );
}

