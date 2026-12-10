import { ArrowRight, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import Container from '../ui/Container';
import Button from '../ui/Button';

/**
 * Packages Listing Page - Final Call to Action Section
 * Invites travelers to request custom tailor-made itineraries via the contact route.
 */
export default function PackagesCTA() {
  const { t } = useTranslation('packages');
  const { getLocalizedPath } = useLanguage();

  return (
    <section className="packages-cta" aria-labelledby="packages-cta-title">
      <div className="packages-cta__backdrop" aria-hidden="true" />
      <div className="packages-cta__glow" aria-hidden="true" />

      <Container size="lg" className="packages-cta__container">
        <div className="packages-cta__pill">
          <Sparkles size={14} className="text-accent" aria-hidden="true" />
          <span>{t('cta.eyebrow')}</span>
        </div>

        <h2 id="packages-cta-title" className="packages-cta__title">
          {t('cta.title')}
        </h2>

        <p className="packages-cta__description">
          {t('cta.description')}
        </p>

        <div className="packages-cta__actions">
          <Button
            to={getLocalizedPath('/contact')}
            variant="primary"
            size="lg"
            rightIcon={<ArrowRight size={18} />}
          >
            {t('cta.btn_contact')}
          </Button>
        </div>
      </Container>
    </section>
  );
}

