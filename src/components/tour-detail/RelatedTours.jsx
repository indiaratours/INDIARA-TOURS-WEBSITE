import { Compass } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import Container from '../ui/Container';
import PackageCard from '../packages/PackageCard';
import { getRelatedTours } from '../../data/tours/tourUtils';

/**
 * Individual Tour Detail - Related Tours Section
 * Recommends up to 3 complementary published itineraries in the same region or category.
 */
export default function RelatedTours({ currentSlug }) {
  const { t } = useTranslation('tours');
  const { currentLanguage } = useLanguage();
  const related = getRelatedTours(currentSlug, 3, currentLanguage);

  if (!related || related.length === 0) return null;

  return (
    <section className="related-tours" aria-labelledby="related-tours-heading">
      <Container size="xl">
        <div className="related-tours__header">
          <div className="related-tours__pill">
            <Compass size={13} className="text-accent" aria-hidden="true" />
            <span>{t('ui.related_tours_pill', { defaultValue: 'MÁS INSPIRACIÓN' })}</span>
          </div>
          <h2 id="related-tours-heading" className="related-tours__title">
            {t('ui.related_tours_title')}
          </h2>
          <p className="related-tours__subtitle">
            {t('ui.related_tours_subtitle')}
          </p>
        </div>

        <div className="related-tours__grid">
          {related.map((tour) => (
            <PackageCard key={tour.id} tour={tour} />
          ))}
        </div>
      </Container>
    </section>
  );
}

