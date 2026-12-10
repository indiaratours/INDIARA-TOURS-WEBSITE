import { Etiqueta } from '../brand';
import './SectionHeading.css';

/**
 * Reusable SectionHeading Component
 * Standardizes section headers with Indiara Etiqueta labels, title, and description.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  titleAs: TitleTag = 'h2',
  className = '',
  children,
  ...rest
}) {
  const classes = ['section-heading', `section-heading--${align}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...rest}>
      {eyebrow && (
        <Etiqueta variant={align === 'left' ? 'left' : 'centered'}>
          {eyebrow}
        </Etiqueta>
      )}
      {title && <TitleTag className="section-heading__title">{title}</TitleTag>}
      {description && <p className="section-heading__description">{description}</p>}
      {children}
    </div>
  );
}
