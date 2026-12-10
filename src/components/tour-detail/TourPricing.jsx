import { Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';
import Button from '../ui/Button';

/**
 * Individual Tour Detail - Transparent Pricing Section
 * Truthful pricing information respecting the custom private travel business model.
 */
export default function TourPricing() {
  const { t } = useTranslation('tours');

  const scrollToInquiry = () => {
    const el = document.getElementById('tour-inquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="tour-pricing" aria-labelledby="tour-pricing-heading">
      <Container size="xl">
        <div className="tour-pricing__card">
          <div className="tour-pricing__header">
            <span className="tour-pricing__badge">{t('ui.pricing_badge', { defaultValue: 'PRESUPUESTO TRANSPARENTE' })}</span>
            <h2 id="tour-pricing-heading" className="tour-pricing__title">
              {t('ui.pricing_title', { defaultValue: 'Precio a consultar' })}
            </h2>
            <p className="tour-pricing__lead">
              {t('ui.pricing_lead', { defaultValue: 'Al tratarse de un viaje privado y a medida, el importe final se calcula en función de la temporada elegida y el número de viajeros.' })}
            </p>
          </div>

          <div className="tour-pricing__features">
            <div className="tour-pricing__feature-item">
              <CheckCircle2 size={18} className="text-accent" aria-hidden="true" />
              <span>{t('ui.pricing_feature1', { defaultValue: 'Sin costes ocultos: desglose detallado de todos los servicios incluidos.' })}</span>
            </div>
            <div className="tour-pricing__feature-item">
              <CheckCircle2 size={18} className="text-accent" aria-hidden="true" />
              <span>{t('ui.pricing_feature2', { defaultValue: 'Vehículo privado climatizado y conductor en exclusiva durante toda la estancia.' })}</span>
            </div>
            <div className="tour-pricing__feature-item">
              <CheckCircle2 size={18} className="text-accent" aria-hidden="true" />
              <span>{t('ui.pricing_feature3', { defaultValue: 'Asistencia 24/7 en español durante tu viaje por la India.' })}</span>
            </div>
          </div>

          <div className="tour-pricing__action">
            <Button
              type="button"
              variant="primary"
              size="lg"
              onClick={scrollToInquiry}
              rightIcon={<Send size={16} />}
            >
              {t('ui.pricing_btn', { defaultValue: 'Solicitar Presupuesto sin Compromiso' })}
            </Button>
            <div className="tour-pricing__guarantee">
              <ShieldCheck size={15} className="text-accent" aria-hidden="true" />
              <span>{t('ui.pricing_guarantee', { defaultValue: 'Atención personalizada en español sin ningún compromiso' })}</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
