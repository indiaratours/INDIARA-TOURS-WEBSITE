import Rhombus from './Rhombus';
import './BrandComponents.css';

/**
 * Etiqueta - Brand section label (max 4 words, UPPERCASE, 0.32em tracking).
 * Variants:
 *  - "centered": thin gold lines on both sides
 *  - "left": left-aligned with gold rhombus before text
 */
export default function Etiqueta({
  children,
  variant = 'centered',
  className = '',
  as: Component = 'div',
  ...rest
}) {
  const isCentered = variant === 'centered';

  return (
    <Component
      className={`etiqueta ${isCentered ? 'etiqueta--centered' : 'etiqueta--left'} ${className}`.trim()}
      {...rest}
    >
      {isCentered ? (
        <>
          <span className="etiqueta__line" aria-hidden="true" />
          <span>{children}</span>
          <span className="etiqueta__line" aria-hidden="true" />
        </>
      ) : (
        <>
          <Rhombus size={11} />
          <span>{children}</span>
        </>
      )}
    </Component>
  );
}
