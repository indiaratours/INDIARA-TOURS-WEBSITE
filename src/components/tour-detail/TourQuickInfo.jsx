import { Calendar, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';

/**
 * Individual Tour Detail - Quick Information Strip
 * Clean, structured metrics overview highlighting duration, route, region and travel style.
 * Powered completely by src/locales/{lang}/tours.json.
 */
export default function TourQuickInfo({ tour }) {
  const { t } = useTranslation('tours');
  const styles = Array.isArray(tour.travelStyle) ? tour.travelStyle.join(', ') : tour.travelStyle || 'Privado';
  const duration = t(`items.${tour.slug}.duration`, { defaultValue: tour.duration });

  return (
    <section className="tour-quick-info" aria-label={t('ui.quick_info_aria', { defaultValue: 'Resumen rápido del viaje' })}>
      <Container size="xl">
        <div className="tour-quick-info__grid">
          {/* 1. Duration */}
          <div className="tour-quick-info__item tour-quick-info__item--duration">
            <div className="tour-quick-info__icon-box" aria-hidden="true">
              <Calendar size={20} className="text-accent" />
            </div>
            <div className="tour-quick-info__text">
              <span className="tour-quick-info__label">{t('ui.duration')}</span>
              <span className="tour-quick-info__value">{duration}</span>
            </div>
          </div>

          {/* 2. Destination / Region */}
          <div className="tour-quick-info__item tour-quick-info__item--destination">
            <div className="tour-quick-info__icon-box" aria-hidden="true">
              <MapPin size={20} className="text-accent" />
            </div>
            <div className="tour-quick-info__text">
              <span className="tour-quick-info__label">{t('ui.destination', { defaultValue: 'Destino Principal' })}</span>
              <span className="tour-quick-info__value tour-quick-info__value--destination">{tour.destination}</span>
            </div>
          </div>

          {/* 3. Travel Style */}
          <div className="tour-quick-info__item tour-quick-info__item--style">
            <div className="tour-quick-info__icon-box" aria-hidden="true">
              <Sparkles size={20} className="text-accent" />
            </div>
            <div className="tour-quick-info__text">
              <span className="tour-quick-info__label">{t('ui.travel_style')}</span>
              <span className="tour-quick-info__value">{styles}</span>
            </div>
          </div>

          {/* 4. Service Type */}
          <div className="tour-quick-info__item tour-quick-info__item--modality">
            <div className="tour-quick-info__icon-box" aria-hidden="true">
              <ShieldCheck size={20} className="text-accent" />
            </div>
            <div className="tour-quick-info__text">
              <span className="tour-quick-info__label">{t('ui.modalidad', { defaultValue: 'Modalidad' })}</span>
              <span className="tour-quick-info__value">{t('ui.private_transport', { defaultValue: 'Tour 100% Privado' })}</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
