import { useTranslation } from 'react-i18next';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Button from '../../../components/ui/Button';
import Container from '../../../components/ui/Container';
import { Etiqueta } from '../../../components/brand';
import { IMAGE_ASSETS } from '../../../data/images/imageAssets';
import { useLanguage } from '../../../hooks/useLanguage';
import { createLocalizedPath } from '../../../utils/localizedRoutes';

/**
 * Section 01: Cinematic Hero Section
 * Primary high-impact visual entrance immediately below Navbar with authentic Indian photography.
 */
export default function HeroSection() {
  const { t } = useTranslation('home');
  const { currentLanguage } = useLanguage();

  const scrollToNextSection = () => {
    const nextSection = document.getElementById('brand-intro');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const heroImage = IMAGE_ASSETS.hero.home;
  const packagesHref = createLocalizedPath('/packages', currentLanguage);
  const contactHref = createLocalizedPath('/contact', currentLanguage);

  const destinations = t('hero.destinations', {
    returnObjects: true,
    defaultValue: [
      'Palacios de Rajasthan',
      'Espiritualidad en Varanasi',
      'El Eterno Taj Mahal',
      'Remansos de Kerala'
    ]
  });

  return (
    <section className="hero-section section-dark" aria-label="Introducción a Indiara Tours">
      {/* Background Layer with Authentic Photography & Dark Wine Overlay */}
      <div className="hero-section__backdrop" aria-hidden="true">
        {heroImage?.src && (
          <img
            src={heroImage.src}
            alt={heroImage.alt}
            className="hero-section__bg-image"
            loading="eager"
            decoding="async"
          />
        )}
        <div className="hero-section__gradient-overlay" />
        <div className="hero-section__glow" />
      </div>

      <Container size="xl" className="hero-section__container">
        {/* Brand Etiqueta Eyebrow */}
        <div className="hero-section__badge-wrap">
          <Etiqueta variant="centered">
            {t('hero.eyebrow', 'DESCUBRE INDIA CON OTROS OJOS')}
          </Etiqueta>
        </div>

        {/* Main H1 Title */}
        <h1 className="hero-section__title">
          {t('hero.title_prefix', 'India, una experiencia que va')}{' '}
          <span className="hero-section__title-accent">{t('hero.title_accent', 'más allá del viaje.')}</span>
        </h1>

        {/* Lead Paragraph */}
        <p className="hero-section__description">
          {t('hero.description', 'Explora la diversidad de India a través de experiencias auténticas, rutas cuidadosamente diseñadas y viajes personalizados.')}
        </p>

        {/* Call to Action Group */}
        <div className="hero-section__actions">
          <Button
            to={packagesHref}
            variant="primary"
            size="lg"
            rightIcon={<ArrowRight size={18} />}
          >
            {t('hero.btn_explore', 'Explorar Viajes')}
          </Button>

          <Button
            to={contactHref}
            variant="outline"
            size="lg"
          >
            {t('hero.btn_design', 'Diseña tu Viaje')}
          </Button>
        </div>

        {/* Decorative Route Labels */}
        <div className="hero-section__destinations-bar" aria-hidden="true">
          {Array.isArray(destinations) && destinations.map((dest, idx) => (
            <span key={dest}>
              {idx > 0 && <span className="hero-section__dot">·</span>}
              <span>{dest}</span>
            </span>
          ))}
        </div>
      </Container>

      {/* Downward Scroll Cue */}
      <button
        type="button"
        className="hero-section__scroll-cue"
        onClick={scrollToNextSection}
        aria-label="Desplazarse a la siguiente sección"
      >
        <span className="hero-section__scroll-text">Descubre Más</span>
        <ChevronDown size={18} className="hero-section__scroll-arrow" aria-hidden="true" />
      </button>
    </section>
  );
}
