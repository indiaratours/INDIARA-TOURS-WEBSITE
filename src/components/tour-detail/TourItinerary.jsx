import { useState } from 'react';
import { ChevronDown, Utensils, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';

/**
 * Individual Tour Detail - Day-by-Day Itinerary Section
 * Interactive vertical timeline accordion with expand/collapse all controls and accessibility attributes.
 */
export default function TourItinerary({ itinerary = [] }) {
  const { t } = useTranslation('tours');

  // Always call hooks unconditionally at the top level
  const [expandedDays, setExpandedDays] = useState(() => {
    const initial = {};
    if (Array.isArray(itinerary)) {
      itinerary.forEach((item, idx) => {
        initial[item.day || idx + 1] = idx < 2;
      });
    }
    return initial;
  });

  if (!Array.isArray(itinerary) || itinerary.length === 0) return null;

  const toggleDay = (dayNum) => {
    setExpandedDays((prev) => ({
      ...prev,
      [dayNum]: !prev[dayNum]
    }));
  };

  const areAllExpanded = itinerary.every((item, idx) => expandedDays[item.day || idx + 1]);

  const toggleAll = () => {
    const nextState = !areAllExpanded;
    const updated = {};
    itinerary.forEach((item, idx) => {
      updated[item.day || idx + 1] = nextState;
    });
    setExpandedDays(updated);
  };

  return (
    <section className="tour-itinerary" aria-labelledby="tour-itinerary-heading">
      <Container size="lg">
        {/* Section Header with Expand/Collapse All Action */}
        <div className="tour-itinerary__header">
          <div>
            <span className="tour-itinerary__eyebrow">{t('ui.itinerary_eyebrow', { defaultValue: 'DÍA A DÍA' })}</span>
            <h2 id="tour-itinerary-heading" className="tour-itinerary__title">
              {t('ui.itinerary', { defaultValue: 'Itinerario Día a Día' })}
            </h2>
            <p className="tour-itinerary__subtitle">
              {t('ui.itinerary_subtitle', { defaultValue: 'Planificación jornada a jornada con traslados coordinados, visitas culturales y tiempo libre para descubrir.' })}
            </p>
          </div>

          <button
            type="button"
            className="tour-itinerary__toggle-all-btn"
            onClick={toggleAll}
            aria-label={areAllExpanded ? t('ui.collapse_all') : t('ui.expand_all')}
          >
            <span>{areAllExpanded ? t('ui.collapse_all') : t('ui.expand_all')}</span>
          </button>
        </div>

        {/* Timeline List */}
        <div className="tour-itinerary__timeline" role="list">
          {itinerary.map((item, index) => {
            const dayNum = item.day || index + 1;
            const isExpanded = Boolean(expandedDays[dayNum]);
            const dayId = `itinerary-day-${dayNum}`;
            const headerId = `itinerary-header-${dayNum}`;

            return (
              <div
                key={dayNum}
                className={`tour-itinerary__item ${isExpanded ? 'is-expanded' : ''}`}
                role="listitem"
              >
                {/* Timeline node marker */}
                <div className="tour-itinerary__marker" aria-hidden="true">
                  <span className="tour-itinerary__marker-dot" />
                </div>

                {/* Day Card */}
                <div className="tour-itinerary__card">
                  {/* Accordion Trigger Header */}
                  <button
                    type="button"
                    id={headerId}
                    className="tour-itinerary__trigger"
                    onClick={() => toggleDay(dayNum)}
                    aria-expanded={isExpanded}
                    aria-controls={dayId}
                  >
                    <div className="tour-itinerary__trigger-left">
                      <span className="tour-itinerary__day-badge">{t('ui.day')} {dayNum}</span>
                      <h3 className="tour-itinerary__day-title">{item.title}</h3>
                    </div>

                    <div className="tour-itinerary__trigger-right">
                      {item.location && (
                        <span className="tour-itinerary__day-location">
                          <MapPin size={13} aria-hidden="true" />
                          <span>{item.location}</span>
                        </span>
                      )}
                      <span
                        className={`tour-itinerary__chevron ${isExpanded ? 'is-rotated' : ''}`}
                        aria-hidden="true"
                      >
                        <ChevronDown size={18} />
                      </span>
                    </div>
                  </button>

                  {/* Accordion Content Body */}
                  {isExpanded && (
                    <div
                      id={dayId}
                      role="region"
                      aria-labelledby={headerId}
                      className="tour-itinerary__body"
                    >
                      {/* Main description */}
                      {item.description && (
                        <p className="tour-itinerary__description">{item.description}</p>
                      )}

                      {/* Phased activities if defined */}
                      {(item.morning || item.afternoon || item.evening) && (
                        <div className="tour-itinerary__phases">
                          {item.morning && (
                            <div className="tour-itinerary__phase">
                              <span className="tour-itinerary__phase-label">{t('ui.morning', { defaultValue: 'Mañana:' })}</span>
                              <span className="tour-itinerary__phase-text">{item.morning}</span>
                            </div>
                          )}
                          {item.afternoon && (
                            <div className="tour-itinerary__phase">
                              <span className="tour-itinerary__phase-label">{t('ui.afternoon', { defaultValue: 'Tarde:' })}</span>
                              <span className="tour-itinerary__phase-text">{item.afternoon}</span>
                            </div>
                          )}
                          {item.evening && (
                            <div className="tour-itinerary__phase">
                              <span className="tour-itinerary__phase-label">{t('ui.evening', { defaultValue: 'Noche:' })}</span>
                              <span className="tour-itinerary__phase-text">{item.evening}</span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Meta badge: Meals */}
                      {item.meals && (
                        <div className="tour-itinerary__meta-row">
                          <div className="tour-itinerary__meta-pill">
                            <Utensils size={14} className="text-accent" aria-hidden="true" />
                            <span><strong>{t('ui.meals_label', { defaultValue: 'Régimen:' })}</strong> {item.meals}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
