import { Check } from 'lucide-react';
import './Form.css';

/**
 * Reusable Checkbox Component
 * Accessible custom styled checkbox control supporting keyboard focus and error states.
 */
export default function Checkbox({
  id,
  name,
  checked,
  onChange,
  label,
  disabled = false,
  hasError = false,
  className = '',
  ...rest
}) {
  const wrapperClasses = [
    'form-checkbox-wrap',
    disabled ? 'form-checkbox-wrap--disabled' : '',
    hasError ? 'form-checkbox-wrap--error' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className={wrapperClasses} htmlFor={id}>
      <input
        type="checkbox"
        id={id}
        name={name}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        aria-invalid={hasError}
        className="form-checkbox-input"
        {...rest}
      />
      <span className="form-checkbox-control" aria-hidden="true">
        <Check size={14} />
      </span>
      {label && <span className="form-checkbox-label">{label}</span>}
    </label>
  );
}

