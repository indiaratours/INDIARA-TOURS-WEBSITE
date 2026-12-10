import { AlertCircle } from 'lucide-react';
import './Form.css';

/**
 * Reusable FormError Component
 * Standalone inline accessible error notification.
 */
export default function FormError({
  children,
  id,
  className = '',
  ...rest
}) {
  if (!children) return null;

  return (
    <div
      id={id}
      className={`form-error-msg ${className}`.trim()}
      role="alert"
      aria-live="assertive"
      {...rest}
    >
      <AlertCircle size={15} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

