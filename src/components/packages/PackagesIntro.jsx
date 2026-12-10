import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';

/**
 * Packages Listing Page - Introduction Section
 * Editorial summary contextualizing the private travel philosophy of India con Sky.
 */
export default function PackagesIntro() {
  const { t } = useTranslation('packages');

  return (
    <section className="packages-intro" aria-label="Nuestra propuesta de viaje">
      <Container size="lg">
        <div className="packages-intro__content">
          <p className="packages-intro__lead">
            {t('intro.lead')}
          </p>
        </div>
      </Container>
    </section>
  );
}

