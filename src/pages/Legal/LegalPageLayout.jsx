import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, ArrowLeft, AlertTriangle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import Container from '../../components/ui/Container';
import { useSEO } from '../../hooks/useSEO';
import './Legal.css';

/**
 * LegalPageLayout - Shared wrapper for all legal compliance documents.
 * Enforces consistent breadcrumbs, headers, legal review advisories, and responsive layout.
 */
export default function LegalPageLayout({
  title,
  subtitle,
  seoTitle,
  seoDesc,
  icon: Icon,
  children
}) {
  const { t } = useTranslation(['legal', 'common']);
  const { getLocalizedPath } = useLanguage();
  const location = useLocation();

  useSEO({
    title: seoTitle || `${title} | India con Sky`,
    description: seoDesc || `${title} - India con Sky`,
    canonicalPath: location.pathname
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [title]);

  return (
    <div className="legal-page-wrapper">
      {/* 1. Header Banner */}
      <header className="legal-header" aria-label={`Cabecera de ${title}`}>
        <div className="legal-header__glow" aria-hidden="true" />
        <Container size="xl">
          {/* Breadcrumb Navigation */}
          <nav aria-label={t('layout.breadcrumbs_home', { defaultValue: 'Miga de pan' })} className="legal-header__breadcrumbs">
            <ol className="legal-header__breadcrumbs-list">
              <li>
                <Link to={getLocalizedPath('/')} className="legal-header__breadcrumb-link">
                  {t('nav.home', { ns: 'common' })}
                </Link>
              </li>
              <li aria-hidden="true" className="legal-header__breadcrumb-separator">
                <ChevronRight size={14} />
              </li>
              <li aria-current="page" className="legal-header__breadcrumb-current">
                {title}
              </li>
            </ol>
          </nav>

          <div className="legal-header__title-wrap">
            {Icon && (
              <div className="legal-header__icon" aria-hidden="true">
                <Icon size={24} />
              </div>
            )}
            <h1 className="legal-header__title">{title}</h1>
          </div>

          <div className="legal-header__meta">
            {subtitle && <span>{subtitle}</span>}
            {subtitle && <span>·</span>}
            <span>{t('layout.last_updated', { defaultValue: 'Última actualización: Noviembre 2026' })}</span>
          </div>

          {/* Legal Review Advisory Callout */}
          <aside className="legal-advisory-box" role="note" aria-label={t('layout.advisory_badge', { defaultValue: 'Marco Legal & Cumplimiento' })}>
            <AlertTriangle size={20} className="legal-advisory-box__icon text-warning" aria-hidden="true" />
            <p className="legal-advisory-box__text">
              <strong>{t('layout.advisory_badge', { defaultValue: 'Marco Legal & Cumplimiento' })}:</strong>{' '}
              {t('layout.advisory_text', { defaultValue: 'Este documento regula las condiciones de uso, contratación y privacidad aplicables a los servicios ofrecidos por India con Sky.' })}
            </p>
          </aside>
        </Container>
      </header>

      {/* 2. Main Document Body */}
      <main className="legal-body-section" id="main-content">
        <Container size="xl">
          <div className="legal-container">
            <div className="legal-card">
              {children}

              {/* Bottom Quick Navigation */}
              <div className="legal-footer-nav">
                <Link to={getLocalizedPath('/')} className="legal-back-link">
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>{t('layout.back_to_home', { defaultValue: 'Volver a la Página Principal' })}</span>
                </Link>

                <Link to={getLocalizedPath('/contact')} className="legal-back-link">
                  <span>{t('layout.contact_legal_cta', { defaultValue: '¿Dudas sobre nuestras condiciones legales? Contáctanos directamente' })}</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}

