import { Suspense } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import { CookieConsent } from './CookieConsent';
import PageLoader from '../ui/PageLoader';
import { useLanguage } from '../../hooks/useLanguage';

/**
 * Global RootLayout Component - India con Sky
 * Hosts the global Navbar, language fallback notice (for EN/DE/FR),
 * main content view with PageLoader fallback, Footer, floating WhatsApp CTA,
 * and GDPR Cookie Consent.
 */
export default function RootLayout() {
  const { t } = useTranslation('common');
  const { currentLanguage, isTranslated, getSpanishEquivalentPath } = useLanguage();

  return (
    <div className="app-shell">
      {/* Accessibility: Skip to main content link for keyboard users */}
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      {/* Global Responsive Navbar */}
      <Navbar />

      {/* Language Fallback Notice (Shown when browsing an EN/DE/FR route while translations are pending) */}
      {!isTranslated && currentLanguage !== 'es' && (
        <aside className="lang-fallback-banner" role="status" aria-live="polite">
          <div className="lang-fallback-banner__container">
            <div className="lang-fallback-banner__message">
              <span className="lang-fallback-banner__badge">
                {t('fallback_banner.badge', 'Nota de Idioma')}
              </span>
              <span>
                {currentLanguage === 'en' && t('fallback_banner.notice_en', 'The English version is currently being prepared. Showing Spanish original content in the meantime.')}
                {currentLanguage === 'de' && t('fallback_banner.notice_de', 'Die deutsche Version wird derzeit vorbereitet. In der Zwischenzeit wird der spanische Originalinhalt angezeigt.')}
                {currentLanguage === 'fr' && t('fallback_banner.notice_fr', 'La version française est en cours de preparación. Affichage du contenu original espagnol en attendant.')}
              </span>
            </div>
            <Link to={getSpanishEquivalentPath()} className="lang-fallback-banner__link">
              {t('fallback_banner.view_es', 'Ver versión en Español')} →
            </Link>
          </div>
        </aside>
      )}

      {/* Main Dynamic View Area */}
      <main id="main-content" className="app-main" tabIndex={-1}>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>

      {/* Global Professional Footer */}
      <Footer />

      {/* Global Floating WhatsApp Contact Action */}
      <WhatsAppButton />

      {/* Global GDPR Cookie Consent Banner & Preferences Modal */}
      <CookieConsent />
    </div>
  );
}
