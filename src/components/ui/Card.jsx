import './Card.css';

/**
 * Reusable Card Component
 * Base surface for tours, reviews, features, and content containers.
 */
export default function Card({
  children,
  variant = 'default',
  padding = 'md',
  className = '',
  as: Component = 'div',
  onClick,
  ...rest
}) {
  const isClickable = Boolean(onClick) || variant === 'interactive';
  const classes = [
    'card',
    `card--${variant}`,
    `card--padding-${padding}`,
    isClickable ? 'card--interactive' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} onClick={onClick} {...rest}>
      {children}
    </Component>
  );
}

export function CardHeader({ children, className = '', ...rest }) {
  return (
    <div className={`card__header ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = '', ...rest }) {
  return (
    <div className={`card__body ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = '', ...rest }) {
  return (
    <div className={`card__footer ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

