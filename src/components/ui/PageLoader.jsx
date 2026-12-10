import { useTranslation } from 'react-i18next';
import LoadingSpinner from './LoadingSpinner';
import './PageLoader.css';

/**
 * Reusable PageLoader Component
 * Lightweight, accessible transition state for lazy-loaded route views.
 */
export default function PageLoader({
  message = 'Cargando contenido...',
  showBrand = true,
  className = '',
  ...rest
}) {
  const { t } = useTranslation('common');
  return (
    <div
      className={`page-loader ${className}`.trim()}
      role="status"
      aria-live="polite"
      {...rest}
    >
      {showBrand && (
        <img
          src="/images/indiara-tours-logo.png"
          alt={t('nav.logo_alt', 'Indiara Tours')}
          className="page-loader__logo"
        />
      )}
      <LoadingSpinner size="lg" color="accent" />
      {showBrand && <span className="page-loader__brand">Indiara Tours</span>}
      <span className="page-loader__caption">{message}</span>
    </div>
  );
}

