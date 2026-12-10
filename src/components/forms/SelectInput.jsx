import { ChevronDown } from 'lucide-react';
import './Form.css';

/**
 * Reusable SelectInput Component
 * Styled dropdown select with accessible keyboard navigation and custom chevron icon.
 */
export default function SelectInput({
  id,
  name,
  value,
  onChange,
  options = [],
  placeholder = 'Seleccione una opción',
  disabled = false,
  hasError = false,
  className = '',
  'aria-describedby': ariaDescribedBy,
  ...rest
}) {
  const classes = [
    'form-input-base',
    'form-select',
    hasError ? 'form-input-base--error' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  const errorDescribedBy = hasError && id ? `${id}-error` : undefined;
  const combinedDescribedBy = [ariaDescribedBy, errorDescribedBy].filter(Boolean).join(' ') || undefined;

  return (
    <div className="form-select-wrap">
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        aria-invalid={hasError}
        aria-describedby={combinedDescribedBy}
        className={classes}
        {...rest}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => {
          const optValue = typeof opt === 'string' ? opt : opt.value;
          const optLabel = typeof opt === 'string' ? opt : opt.label;
          return (
            <option key={optValue} value={optValue}>
              {optLabel}
            </option>
          );
        })}
      </select>
      <span className="form-select-chevron" aria-hidden="true">
        <ChevronDown size={18} />
      </span>
    </div>
  );
}

