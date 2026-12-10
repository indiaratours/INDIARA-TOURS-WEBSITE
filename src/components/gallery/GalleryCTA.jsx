import { ArrowRight, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import Container from '../ui/Container';
import Button from '../ui/Button';

/**
 * Gallery Page - Final Call to Action Section
 * Inspires travelers to turn visual inspiration into a customized private journey.
 */
export default function GalleryCTA() {
  const { t } = useTranslation('gallery');
  const { getLocalizedPath } = useLanguage();

  return (
    <section className="gallery-cta" aria-labelledby="gallery-cta-heading">
      <div className="gallery-cta__backdrop" aria-hidden="true" />
      <div className="gallery-cta__glow" aria-hidden="true" />

      <Container size="lg" className="gallery-cta__container">
        <div className="gallery-cta__pill">
          <Sparkles size={14} className="text-accent" aria-hidden="true" />
          <span>{t('cta.eyebrow')}</span>
        </div>

        <h2 id="gallery-cta-heading" className="gallery-cta__title">
          {t('cta.title')}
        </h2>

        <p className="gallery-cta__description">
          {t('cta.description')}
        </p>

        <div className="gallery-cta__actions">
          <Button
            to={getLocalizedPath('/packages')}
            variant="primary"
            size="lg"
            rightIcon={<ArrowRight size={18} />}
          >
            {t('cta.btn_packages', { defaultValue: 'Explorar Paquetes de Viaje' })}
          </Button>

          <Button
            to={getLocalizedPath('/contact')}
            variant="outline"
            size="lg"
          >
            {t('cta.btn_contact')}
          </Button>
        </div>
      </Container>
    </section>
  );
}

