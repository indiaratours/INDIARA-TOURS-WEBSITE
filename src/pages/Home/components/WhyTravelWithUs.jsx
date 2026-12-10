import { useTranslation } from 'react-i18next';
import { Compass, Sparkles, MessageCircleHeart, Route } from 'lucide-react';
import Container from '../../../components/ui/Container';
import SectionHeading from '../../../components/ui/SectionHeading';
import Card from '../../../components/ui/Card';

const FEATURE_ICONS = [Compass, Sparkles, MessageCircleHeart, Route];

/**
 * Section 03: Why Travel with India con Sky
 * 4 feature pillars detailing the brand's travel ethos and approach.
 */
export default function WhyTravelWithUs() {
  const { t } = useTranslation('home');

  const defaultFeatures = [
    {
      title: 'Viajes Personalizados',
      description: 'Rutas adaptadas a tus intereses, ritmo y forma de descubrir el mundo.'
    },
    {
      title: 'Experiencias Auténticas',
      description: 'Descubre la cultura, las tradiciones y la vida local más allá de los lugares habituales.'
    },
    {
      title: 'Atención Cercana',
      description: 'Acompañamiento y comunicación durante la planificación de tu experiencia.'
    },
    {
      title: 'Rutas Cuidadosamente Diseñadas',
      description: 'Itinerarios pensados para aprovechar cada destino y disfrutar el viaje sin prisas.'
    }
  ];

  const features = t('why_us.features', { returnObjects: true, defaultValue: defaultFeatures });

  return (
    <section className="why-us-section" aria-labelledby="why-us-heading">
      <Container size="xl">
        <SectionHeading
          eyebrow={t('why_us.eyebrow', 'LA DIFERENCIA INDIA CON SKY')}
          title={t('why_us.title', 'Cada viaje tiene su propia historia.')}
          id="why-us-heading"
          align="center"
        />

        <div className="why-us-grid">
          {Array.isArray(features) && features.map((feature, index) => {
            const Icon = FEATURE_ICONS[index] || Compass;
            return (
              <Card
                key={feature.title || index}
                variant="default"
                padding="lg"
                className="why-us-card"
              >
                <div className="why-us-card__icon-wrap" aria-hidden="true">
                  <Icon size={24} className="why-us-card__icon" />
                  <span className="why-us-card__number">0{index + 1}</span>
                </div>
                <h3 className="why-us-card__title">{feature.title}</h3>
                <p className="why-us-card__description">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
