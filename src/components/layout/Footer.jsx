import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, ShieldCheck, ChevronRight } from 'lucide-react';
import Container from '../ui/Container';
import SocialLinks from '../ui/SocialLinks';
import { CONTACT_INFO } from '../../data/contactInfo';
import { openCookiePreferences } from './CookieConsent';
import { useLanguage } from '../../hooks/useLanguage';
import { createLocalizedPath } from '../../utils/localizedRoutes';
import './Footer.css';

/**
 * Reusable Footer Component - Indiara Tours
 * 4-column layout with brand, navigation, legal compliance links, and centralized contact info.
 */
export default function Footer() {
  const { t } = useTranslation('common');
  const { currentLanguage } = useLanguage();
  const currentYear = new Date().getFullYear();

  const exploreLinks = [
    { rawPath: '/', label: t('nav.home', 'Inicio') },
    { rawPath: '/packages', label: t('nav.packages', 'Paquetes de Viaje') },
    { rawPath: '/gallery', label: t('nav.gallery', 'Galería Fotográfica') },
    { rawPath: '/testimonials', label: t('nav.testimonials', 'Testimonios de Viajeros') },
    { rawPath: '/about', label: t('nav.about', 'Sobre Nosotros') },
    { rawPath: '/contact', label: t('nav.contact', 'Contacto y Asistencia') }
  ];

  const legalLinks = [
    { rawPath: '/privacy-policy', label: t('legal.privacy_title', 'Política de Privacidad') },
    { rawPath: '/terms', label: t('legal.terms_title', 'Términos y Condiciones') },
    { rawPath: '/cookie-policy', label: t('legal.cookie_title', 'Política de Cookies') },
    { rawPath: '/cancellation-policy', label: t('legal.cancellation_title', 'Cancelaciones y Reembolsos') },
    { rawPath: '/booking-conditions', label: t('legal.booking_title', 'Condiciones de Reserva') },
    { rawPath: '/legal-notice', label: t('legal.legal_notice_title', 'Aviso Legal') }
  ];

  const homeHref = createLocalizedPath('/', currentLanguage);

  return (
    <footer className="footer section-dark" role="contentinfo" aria-label={t('footer.aria_label', { defaultValue: 'Pie de página' })}>
      <Container size="xl">
        <div className="footer__grid">
          {/* Column 1: Brand & Philosophy */}
          <div className="footer__col">
            <Link to={homeHref} className="footer__brand" aria-label={t('nav.brand_aria', 'Indiara Tours - Ir al inicio')}>
              <span className="footer__brand-icon">
                <img
                  src="/images/indiara-tours-logo.png"
                  alt={t('nav.logo_alt', CONTACT_INFO.brandName)}
                  className="footer__brand-logo-img"
                />
              </span>
              <span>
                {t('nav.brand_title', 'Indiara')} <span className="footer__brand-accent">{t('nav.brand_accent', 'Tours')}</span>
              </span>
            </Link>
            <p className="footer__desc">
              {t('footer.brand_desc', 'Especialistas en viajes privados y exclusivos por la India en español, inglés, francés y alemán. Diseñamos itinerarios personalizados con guías locales, transportes premium y asistencia 24/7.')}
            </p>
            <div className="footer__badge-pill">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>{t('footer.badge_text', 'Turismo Seguro y Autorizado')}</span>
            </div>
            <SocialLinks className="footer__socials" />
          </div>

          {/* Column 2: Explora */}
          <div className="footer__col">
            <h3 className="footer__title">{t('footer.col_explore', 'Explora')}</h3>
            <ul className="footer__links">
              {exploreLinks.map((link) => (
                <li key={link.rawPath}>
                  <Link to={createLocalizedPath(link.rawPath, currentLanguage)} className="footer__link">
                    <ChevronRight size={14} aria-hidden="true" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Información Legal */}
          <div className="footer__col">
            <h3 className="footer__title">{t('footer.col_legal', 'Legal y Transparencia')}</h3>
            <ul className="footer__links">
              {legalLinks.map((link) => (
                <li key={link.rawPath}>
                  <Link to={createLocalizedPath(link.rawPath, currentLanguage)} className="footer__link">
                    <ChevronRight size={14} aria-hidden="true" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={openCookiePreferences}
                  className="footer__link footer__cookie-link-btn"
                  aria-label={t('footer.cookies_config', 'Configuración de Cookies')}
                >
                  <ChevronRight size={14} aria-hidden="true" />
                  <span>{t('footer.cookies_config', 'Configuración de Cookies')}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contacto */}
          <div className="footer__col">
            <h3 className="footer__title">{t('footer.col_contact', 'Contacto')}</h3>
            <ul className="footer__contact-list">
              <li className="footer__contact-item">
                <Mail size={18} className="footer__contact-icon" aria-hidden="true" />
                <div className="footer__contact-text">
                  <a href={`mailto:${CONTACT_INFO.email}`}>
                    {CONTACT_INFO.email}
                  </a>
                  <span className="footer__contact-hint">{t('footer.email_hint', { defaultValue: 'Consultas y cotizaciones a medida' })}</span>
                </div>
              </li>
              {(CONTACT_INFO.phones || []).map((phoneItem) => (
                <li key={phoneItem.id} className="footer__contact-item">
                  <Phone size={18} className="footer__contact-icon" aria-hidden="true" />
                  <div className="footer__contact-text">
                    <a href={`tel:${phoneItem.callable}`}>
                      {phoneItem.display}
                    </a>
                    <span className="footer__contact-hint">{t('footer.phone_hint', { defaultValue: 'Teléfono y WhatsApp · Atención personalizada' })}</span>
                  </div>
                </li>
              ))}
              <li className="footer__contact-item">
                <MapPin size={18} className="footer__contact-icon" aria-hidden="true" />
                <div className="footer__contact-text">
                  <span>{CONTACT_INFO.location.fullAddress}</span>
                  <span className="footer__contact-hint">{t('footer.location_hint', { defaultValue: CONTACT_INFO.location.note })}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {currentYear} <strong>{CONTACT_INFO.brandName}</strong>. {t('footer.rights', 'Todos los derechos reservados.')}
          </p>
          <p className="footer__bottom-disclaimer">
            {t('footer.disclaimer', 'Indiara Tours opera itinerarios y experiencias privadas de viaje bajo estrictos estándares de calidad y seguridad turística en el subcontinente indio.')}
          </p>
        </div>
      </Container>
    </footer>
  );
}
