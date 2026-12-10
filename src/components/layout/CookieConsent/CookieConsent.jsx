import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Cookie, ShieldCheck, X, Settings2, Check } from 'lucide-react';
import { getStoredConsent, saveConsent } from './cookieConsentUtils';
import { useLanguage } from '../../../hooks/useLanguage';
import { createLocalizedPath } from '../../../utils/localizedRoutes';
import './CookieConsent.css';

/**
 * CookieConsent - Banner and Preferences Modal
 * GDPR-compliant consent manager with necessary, analytics, and marketing categories.
 */
export default function CookieConsent() {
  const { t } = useTranslation('common');
  const { currentLanguage } = useLanguage();
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Lazy initialization from stored preferences
  const [preferences, setPreferences] = useState(() => {
    const existing = getStoredConsent();
    if (existing) {
      return {
        necessary: true,
        analytics: Boolean(existing.analytics),
        marketing: Boolean(existing.marketing)
      };
    }
    return {
      necessary: true,
      analytics: false,
      marketing: false
    };
  });

  useEffect(() => {
    // Check if user has already saved consent
    const existing = getStoredConsent();
    if (!existing) {
      // Short delay for smoother page entrance
      const timer = setTimeout(() => setShowBanner(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  // Listen for external trigger to reopen preferences modal
  useEffect(() => {
    const handleOpen = () => {
      const existing = getStoredConsent();
      if (existing) {
        setPreferences({
          necessary: true,
          analytics: Boolean(existing.analytics),
          marketing: Boolean(existing.marketing)
        });
      }
      setShowModal(true);
    };

    window.addEventListener('open-cookie-preferences', handleOpen);
    return () => window.removeEventListener('open-cookie-preferences', handleOpen);
  }, []);

  // Trap escape key & body scroll lock when modal is open
  useEffect(() => {
    if (!showModal) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowModal(false);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showModal]);

  const handleAcceptAll = () => {
    const fullConsent = { necessary: true, analytics: true, marketing: true };
    saveConsent(fullConsent);
    setPreferences(fullConsent);
    setShowBanner(false);
    setShowModal(false);
  };

  const handleRejectOptional = () => {
    const minimalConsent = { necessary: true, analytics: false, marketing: false };
    saveConsent(minimalConsent);
    setPreferences(minimalConsent);
    setShowBanner(false);
    setShowModal(false);
  };

  const handleSaveCustom = () => {
    saveConsent(preferences);
    setShowBanner(false);
    setShowModal(false);
  };

  const toggleCategory = (category) => {
    if (category === 'necessary') return;
    setPreferences((prev) => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const cookiePolicyHref = createLocalizedPath('/cookie-policy', currentLanguage);

  return (
    <>
      {/* 1. Cookie Notice Banner */}
      {showBanner && !showModal && (
        <aside
          className="cookie-banner"
          role="region"
          aria-label={t('cookie.title', 'Tu Privacidad y Uso de Cookies')}
        >
          <div className="cookie-banner__container">
            <div className="cookie-banner__main">
              <div className="cookie-banner__icon-wrap" aria-hidden="true">
                <Cookie size={24} className="text-accent" />
              </div>

              <div className="cookie-banner__text-wrap">
                <h3 className="cookie-banner__title">
                  {t('cookie.title', 'Tu Privacidad y Uso de Cookies')}
                </h3>
                <p className="cookie-banner__desc">
                  {t('cookie.desc', 'Utilizamos cookies técnicas necesarias para el funcionamiento seguro del sitio web y, con tu consentimiento, cookies analíticas para mejorar tu experiencia.')}{' '}
                  <Link to={cookiePolicyHref} className="cookie-banner__policy-link">
                    {t('cookie.policy_link', 'Política de Cookies')}
                  </Link>.
                </p>
              </div>
            </div>

            <div className="cookie-banner__actions">
              <button
                type="button"
                onClick={handleAcceptAll}
                className="btn btn-primary btn-sm cookie-banner__btn"
              >
                <span>{t('cookie.accept_all', 'Aceptar Todas')}</span>
              </button>

              <button
                type="button"
                onClick={handleRejectOptional}
                className="btn btn-secondary btn-sm cookie-banner__btn"
              >
                <span>{t('cookie.reject_all', 'Rechazar Opcionales')}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="btn btn-outline btn-sm cookie-banner__btn"
                aria-label={t('cookie.configure', 'Configurar')}
              >
                <Settings2 size={15} aria-hidden="true" />
                <span>{t('cookie.configure', 'Configurar')}</span>
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* 2. Preferences Modal */}
      {showModal && (
        <div
          className="cookie-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
        >
          <div className="cookie-modal-backdrop" onClick={() => setShowModal(false)} aria-hidden="true" />

          <div className="cookie-modal-dialog">
            <div className="cookie-modal-header">
              <div className="cookie-modal-header__title-wrap">
                <div className="cookie-modal-header__icon">
                  <ShieldCheck size={22} className="text-accent" aria-hidden="true" />
                </div>
                <div>
                  <h2 id="cookie-modal-title" className="cookie-modal-title">
                    {t('cookie.modal_title', 'Centro de Preferencias de Cookies')}
                  </h2>
                  <p className="cookie-modal-subtitle">
                    {t('cookie.modal_desc', 'Gestiona qué categorías de cookies autorizas en tu navegador para Indiara Tours.')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="cookie-modal-close-btn"
                aria-label={t('cookie.close_aria', 'Cerrar panel de preferencias de cookies (Escape)')}
              >
                <X size={20} />
              </button>
            </div>

            <div className="cookie-modal-body">
              {/* Category 1: Necessary */}
              <div className="cookie-category-item">
                <div className="cookie-category-header">
                  <div className="cookie-category-info">
                    <h3 className="cookie-category-title">{t('cookie.necessary_title', 'Cookies Técnicas y Obligatorias')}</h3>
                    <span className="cookie-badge cookie-badge--required">{t('cookie.necessary_badge', 'Siempre Activas')}</span>
                  </div>
                  <div className="cookie-toggle cookie-toggle--disabled" aria-hidden="true">
                    <span className="cookie-toggle-slider cookie-toggle-slider--checked">
                      <Check size={14} />
                    </span>
                  </div>
                </div>
                <p className="cookie-category-desc">
                  {t('cookie.necessary_desc', 'Imprescindibles para la navegación, seguridad básica, autenticación de sesión y el almacenamiento de tus propias preferencias de privacidad. No pueden desactivarse.')}
                </p>
              </div>

              {/* Category 2: Analytics */}
              <div className="cookie-category-item">
                <div className="cookie-category-header">
                  <div className="cookie-category-info">
                    <h3 className="cookie-category-title">{t('cookie.analytics_title', 'Cookies Analíticas y de Rendimiento')}</h3>
                    <span className="cookie-badge">{t('cookie.optional_badge', 'Opcional')}</span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={preferences.analytics}
                    onClick={() => toggleCategory('analytics')}
                    className={`cookie-toggle-btn ${preferences.analytics ? 'is-active' : ''}`}
                    aria-label={t('cookie.analytics_toggle_aria', 'Permitir cookies analíticas')}
                  >
                    <span className="cookie-toggle-indicator" />
                  </button>
                </div>
                <p className="cookie-category-desc">
                  {t('cookie.analytics_desc', 'Nos ayudan a comprender de manera agregada y totalmente anónima cómo interactúan los viajeros con nuestros itinerarios y contenidos, facilitando mejoras en la velocidad y usabilidad del sitio web.')}
                </p>
              </div>

              {/* Category 3: Marketing */}
              <div className="cookie-category-item">
                <div className="cookie-category-header">
                  <div className="cookie-category-info">
                    <h3 className="cookie-category-title">{t('cookie.marketing_title', 'Cookies de Personalización')}</h3>
                    <span className="cookie-badge">{t('cookie.optional_badge', 'Opcional')}</span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={preferences.marketing}
                    onClick={() => toggleCategory('marketing')}
                    className={`cookie-toggle-btn ${preferences.marketing ? 'is-active' : ''}`}
                    aria-label={t('cookie.marketing_toggle_aria', 'Permitir cookies de personalización')}
                  >
                    <span className="cookie-toggle-indicator" />
                  </button>
                </div>
                <p className="cookie-category-desc">
                  {t('cookie.marketing_desc', 'Permiten mostrar recomendaciones de destinos y paquetes de viaje adaptados a tus intereses previos de consulta.')}
                </p>
              </div>
            </div>

            <div className="cookie-modal-footer">
              <button
                type="button"
                onClick={handleRejectOptional}
                className="btn btn-secondary btn-sm"
              >
                <span>{t('cookie.reject_all', 'Rechazar Opcionales')}</span>
              </button>
              <div className="cookie-modal-footer__right">
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="btn btn-outline btn-sm"
                >
                  <span>{t('cookie.accept_all', 'Aceptar Todas')}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="btn btn-primary btn-sm"
                >
                  <span>{t('cookie.save_btn', 'Guardar Preferencias')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
