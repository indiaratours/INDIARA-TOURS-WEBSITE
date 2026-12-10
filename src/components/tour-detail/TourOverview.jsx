import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';

/**
 * Individual Tour Detail - Overview Section
 * Editorial storytelling giving deep cultural context and setting expectations for the itinerary.
 */
export default function TourOverview({ tour }) {
  const { t } = useTranslation('tours');
  const content = tour.overview || tour.description || tour.shortDescription;

  if (!content) return null;

  return (
    <section className="tour-overview" aria-labelledby="tour-overview-heading">
      <Container size="lg">
        <div className="tour-overview__content">
          <span className="tour-overview__eyebrow">{t('ui.overview')}</span>
          <h2 id="tour-overview-heading" className="tour-overview__heading">
            {t('ui.overview_heading', { defaultValue: 'Una experiencia diseñada para descubrir la India con autenticidad.' })}
          </h2>
          <div className="tour-overview__prose">
            <p>{content}</p>
            {tour.shortDescription && tour.overview && tour.overview !== tour.shortDescription && (
              <p className="tour-overview__subtext">{tour.shortDescription}</p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

