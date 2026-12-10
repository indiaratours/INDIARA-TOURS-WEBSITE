import Container from '../ui/Container';
import './PageSection.css';

/**
 * Reusable PageSection Component
 * Provides consistent vertical rhythm and container integration for page blocks.
 */
export default function PageSection({
  children,
  bg = 'primary',
  padding = 'lg',
  containerSize = 'xl',
  withContainer = true,
  borderTop = false,
  borderBottom = false,
  id,
  className = '',
  as: Component = 'section',
  ...rest
}) {
  const classes = [
    'page-section',
    `page-section--bg-${bg}`,
    `page-section--padding-${padding}`,
    borderTop ? 'page-section--border-top' : '',
    borderBottom ? 'page-section--border-bottom' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component id={id} className={classes} {...rest}>
      {withContainer ? (
        <Container size={containerSize}>{children}</Container>
      ) : (
        children
      )}
    </Component>
  );
}

