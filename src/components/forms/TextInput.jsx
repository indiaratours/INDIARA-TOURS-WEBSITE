import './Form.css';

/**
 * Reusable TextInput Component
 * Accessible single-line input field with support for icons and error states.
 */
export default function TextInput({
  id,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  disabled = false,
  hasError = false,
  leftIcon = null,
  rightIcon = null,
  className = '',
  'aria-describedby': ariaDescribedBy,
  ...rest
}) {
  const hasLeft = Boolean(leftIcon);
  const hasRight = Boolean(rightIcon);

  const wrapperClasses = [
    'form-input-wrap',
    hasLeft ? 'form-input-wrap--has-left-icon' : '',
    hasRight ? 'form-input-wrap--has-right-icon' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  const inputClasses = [
    'form-input-base',
    hasError ? 'form-input-base--error' : ''
  ]
    .filter(Boolean)
    .join(' ');

  const errorDescribedBy = hasError && id ? `${id}-error` : undefined;
  const combinedDescribedBy = [ariaDescribedBy, errorDescribedBy].filter(Boolean).join(' ') || undefined;

  return (
    <div className={wrapperClasses}>
      {hasLeft && (
        <span className="form-input-icon form-input-icon--left" aria-hidden="true">
          {leftIcon}
        </span>
      )}

      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={hasError}
        aria-describedby={combinedDescribedBy}
        className={inputClasses}
        {...rest}
      />

      {hasRight && (
        <span className="form-input-icon form-input-icon--right" aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </div>
  );
}

