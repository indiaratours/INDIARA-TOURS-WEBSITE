import { AlertCircle, RotateCcw } from 'lucide-react';
import Button from './Button';
import './ErrorMessage.css';

/**
 * Reusable ErrorMessage Component
 * Accessible error block with icon, message, and optional retry callback.
 */
export default function ErrorMessage({
  title = 'Ha ocurrido un error',
  message,
  onRetry = null,
  retryLabel = 'Reintentar',
  compact = false,
  className = '',
  ...rest
}) {
  const classes = [
    'error-message',
    compact ? 'error-message--compact' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} role="alert" aria-live="assertive" {...rest}>
      <span className="error-message__icon" aria-hidden="true">
        <AlertCircle size={compact ? 18 : 22} />
      </span>
      <div className="error-message__content">
        {title && <div className="error-message__title">{title}</div>}
        {message && <p className="error-message__desc">{message}</p>}
        {onRetry && (
          <div className="error-message__action">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<RotateCcw size={14} />}
              onClick={onRetry}
            >
              {retryLabel}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

