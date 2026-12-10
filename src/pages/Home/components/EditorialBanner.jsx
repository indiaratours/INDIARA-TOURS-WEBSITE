import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import Container from '../../../components/ui/Container';
import Button from '../../../components/ui/Button';
import { IMAGE_ASSETS } from '../../../data/images/imageAssets';
import { useLanguage } from '../../../hooks/useLanguage';
import { createLocalizedPath } from '../../../utils/localizedRoutes';

/**
 * Section 06: India Travel Experience / Editorial Banner
 * Wide cinematic statement banner with authentic photography and high visual contrast.
 */
export default function EditorialBanner() {
  const { t } = useTranslation('home');
  const { currentLanguage } = useLanguage();
  const bannerImage = IMAGE_ASSETS.editorial.banner;
  const contactHref = createLocalizedPath('/contact', currentLanguage);

  return (
    <section className="editorial-banner" aria-label="Inspiración de viaje">
      <div className="editorial-banner__backdrop" aria-hidden="true">
        {bannerImage?.src && (
          <img
            src={bannerImage.src}
            alt={bannerImage.alt}
            className="editorial-banner__bg-image"
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <div className="editorial-banner__glow" aria-hidden="true" />

      <Container size="lg" className="editorial-banner__container">
        <span className="editorial-banner__eyebrow">
          {t('editorial.eyebrow', 'INMERSIÓN & DESCUBRIMIENTO')}
        </span>
        <h2 className="editorial-banner__heading">
          {t('editorial.heading_prefix', 'Déjate sorprender por la')}{' '}
          <span className="editorial-banner__heading-accent">
            {t('editorial.heading_accent', 'magia de India.')}
          </span>
        </h2>
        <p className="editorial-banner__text">
          {t('editorial.description', 'Desde antiguos palacios hasta paisajes naturales extraordinarios, cada rincón guarda una historia por descubrir.')}
        </p>

        <div className="editorial-banner__actions">
          <Button
            to={contactHref}
            variant="primary"
            size="lg"
            rightIcon={<ArrowRight size={18} />}
          >
            {t('editorial.btn_contact', 'Empieza a Planificar')}
          </Button>
        </div>
      </Container>
    </section>
  );
}
