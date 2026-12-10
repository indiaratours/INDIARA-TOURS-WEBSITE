import './BrandComponents.css';

/**
 * Indiara 4-point diamond ornament (SVG).
 * Uses --color-oro on light surfaces and --color-oro-claro in .section-dark.
 */
export default function Rhombus({ size = 12, className = '', ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      className={`indiara-rhombus ${className}`.trim()}
      aria-hidden="true"
      {...rest}
    >
      <path d="M8 0 L10.2 5.8 L16 8 L10.2 10.2 L8 16 L5.8 10.2 L0 8 L5.8 5.8 Z" />
    </svg>
  );
}
