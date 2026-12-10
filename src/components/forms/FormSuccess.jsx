import { CheckCircle2 } from 'lucide-react';
import './Form.css';

/**
 * Reusable FormSuccess Component
 * Standalone inline accessible success confirmation message.
 */
export default function FormSuccess({
  children,
  id,
  className = '',
  ...rest
}) {
  if (!children) return null;

  return (
    <div
      id={id}
      className={`form-success-msg ${className}`.trim()}
      role="status"
      aria-live="polite"
      {...rest}
    >
      <CheckCircle2 size={15} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

