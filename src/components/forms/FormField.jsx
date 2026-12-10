import { AlertCircle } from 'lucide-react';
import './Form.css';

/**
 * Reusable FormField Component
 * Accessible wrapper standardizing field labels, required markers, hints, and errors.
 */
export default function FormField({
  id,
  label,
  required = false,
  hint = null,
  error = null,
  children,
  className = '',
  ...rest
}) {
  return (
    <div className={`form-field ${className}`.trim()} {...rest}>
      {(label || hint) && (
        <div className="form-field__label-wrap">
          {label && (
            <label htmlFor={id} className="form-field__label">
              {label}
              {required && (
                <span className="form-field__required" aria-hidden="true">
                  *
                </span>
              )}
            </label>
          )}
          {hint && <span className="form-field__hint">{hint}</span>}
        </div>
      )}

      {children}

      {error && (
        <div className="form-error-msg" id={id ? `${id}-error` : undefined} role="alert">
          <AlertCircle size={14} aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

