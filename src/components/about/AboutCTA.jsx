import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import Container from '../ui/Container';

/**
 * AboutCTA - Closing Call to Action for About Us Page
 * Directs travelers toward package exploration or personalized itinerary planning.
 */
export default function AboutCTA() {
  const { t } = useTranslation('about');
  const { getLocalizedPath } = useLanguage();

  return (
    <section className="about-cta" aria-labelledby="about-cta-title">
      <Container size="lg" className="about-cta__container">
        <div className="about-cta__badge">
          <Sparkles size={14} className="text-accent" aria-hidden="true" />
          <span>{t('cta.eyebrow')}</span>
        </div>

        <h2 id="about-cta-title" className="about-cta__title">
          {t('cta.title')}
        </h2>

        <p className="about-cta__text">
          {t('cta.description')}
        </p>

        <div className="about-cta__actions">
          <Link to={getLocalizedPath('/packages')} className="btn btn-primary btn-lg">
            <span>{t('cta.btn_packages', { defaultValue: 'Explorar Paquetes de Viaje' })}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link to={getLocalizedPath('/contact')} className="btn btn-secondary btn-lg">
            <Mail size={18} aria-hidden="true" />
            <span>{t('cta.btn_contact')}</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}

