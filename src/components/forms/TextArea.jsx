import './Form.css';

/**
 * Reusable TextArea Component
 * Accessible multi-line input field for inquiries, notes, and custom itinerary requests.
 */
export default function TextArea({
  id,
  name,
  value,
  onChange,
  placeholder,
  rows = 4,
  disabled = false,
  hasError = false,
  className = '',
  'aria-describedby': ariaDescribedBy,
  ...rest
}) {
  const classes = [
    'form-input-base',
    'form-textarea',
    hasError ? 'form-input-base--error' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  const errorDescribedBy = hasError && id ? `${id}-error` : undefined;
  const combinedDescribedBy = [ariaDescribedBy, errorDescribedBy].filter(Boolean).join(' ') || undefined;

  return (
    <textarea
      id={id}
      name={name}
      rows={rows}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      aria-invalid={hasError}
      aria-describedby={combinedDescribedBy}
      className={classes}
      {...rest}
    />
  );
}

