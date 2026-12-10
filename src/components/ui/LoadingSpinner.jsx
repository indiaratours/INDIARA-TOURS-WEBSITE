import { Loader2 } from 'lucide-react';
import './LoadingSpinner.css';

const SIZE_MAP = {
  sm: 16,
  md: 24,
  lg: 36,
  xl: 48
};

/**
 * Reusable LoadingSpinner Component
 * Accessible loading indicator supporting multiple sizes and colors.
 */
export default function LoadingSpinner({
  size = 'md',
  color = 'accent',
  label = 'Cargando...',
  showLabel = false,
  inline = false,
  className = '',
  ...rest
}) {
  const pixelSize = SIZE_MAP[size] || 24;

  const wrapperClasses = [
    'loading-spinner-wrap',
    inline ? 'loading-spinner-wrap--inline' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  const spinnerClasses = [
    'loading-spinner',
    `loading-spinner--${color}`
  ].join(' ');

  return (
    <div className={wrapperClasses} role="status" aria-live="polite" {...rest}>
      <span className={spinnerClasses} aria-hidden="true">
        <Loader2 size={pixelSize} />
      </span>
      {showLabel ? (
        <span className="loading-spinner__text">{label}</span>
      ) : (
        <span className="sr-only">{label}</span>
      )}
    </div>
  );
}
