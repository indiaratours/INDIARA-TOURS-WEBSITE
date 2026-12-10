import { ArrowRight, Compass } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../../hooks/useLanguage';
import Container from '../../../components/ui/Container';
import Button from '../../../components/ui/Button';

/**
 * Section 09: Final Closing Call-to-Action
 * High-conversion closing banner inviting travelers to begin planning their journey.
 */
export default function FinalCTA() {
  const { t } = useTranslation('home');
  const { getLocalizedPath } = useLanguage();

  return (
    <section className="final-cta-section section-dark" aria-labelledby="final-cta-heading">
      <div className="final-cta__backdrop" aria-hidden="true" />
      <div className="final-cta__glow" aria-hidden="true" />

      <Container size="lg" className="final-cta__container">
        <div className="final-cta__icon-wrap" aria-hidden="true">
          <Compass size={28} className="text-accent" />
        </div>

        <h2 id="final-cta-heading" className="final-cta__heading">
          {t('final_cta.heading_prefix')}{' '}
          <span className="final-cta__heading-accent">{t('final_cta.heading_accent')}</span>
        </h2>

        <p className="final-cta__description">
          {t('final_cta.description')}
        </p>

        <div className="final-cta__actions">
          <Button
            to={getLocalizedPath('/contact')}
            variant="primary"
            size="lg"
            rightIcon={<ArrowRight size={18} />}
          >
            {t('final_cta.btn_contact')}
          </Button>

          <Button
            to={getLocalizedPath('/packages')}
            variant="secondary"
            size="lg"
          >
            {t('final_cta.btn_packages')}
          </Button>
        </div>
      </Container>
    </section>
  );
}

