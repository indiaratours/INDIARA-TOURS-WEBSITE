import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import Button from '../../../components/ui/Button';
import Container from '../../../components/ui/Container';
import { Etiqueta, MarcoArco, CierreMarca } from '../../../components/brand';
import { IMAGE_ASSETS } from '../../../data/images/imageAssets';
import { useLanguage } from '../../../hooks/useLanguage';
import { createLocalizedPath } from '../../../utils/localizedRoutes';

/**
 * Section 02: Brand Introduction
 * Two-column editorial presentation explaining the travel philosophy of India con Sky.
 */
export default function BrandIntroduction() {
  const { t } = useTranslation('home');
  const { currentLanguage } = useLanguage();
  const introImage = IMAGE_ASSETS.editorial.intro;
  const aboutHref = createLocalizedPath('/about', currentLanguage);

  return (
    <section id="brand-intro" className="brand-intro" aria-labelledby="brand-intro-heading">
      <Container size="xl">
        <div className="brand-intro__grid">
          {/* Editorial Column (Left) */}
          <div className="brand-intro__editorial">
            <Etiqueta variant="left">{t('intro.eyebrow', 'MÁS QUE UN DESTINO')}</Etiqueta>
            <h2 id="brand-intro-heading" className="brand-intro__heading">
              {t('intro.heading_prefix', 'India no solo se visita.')}{' '}
              <span className="brand-intro__heading-accent">{t('intro.heading_accent', 'Se vive.')}</span>
            </h2>
            <div className="brand-intro__prose">
              <p>
                {t('intro.p1', 'Viajar a la India es adentrarse en un universo de contrastes infinitos, donde siglos de historia conviven con una espiritualidad palpable en cada rincón, desde las majestuosas ciudadelas de Rajasthan hasta el silencio místico del río Ganges.')}
              </p>
              <p>
                {t('intro.p2', 'En Indiara Tours entendemos que cada viajero busca una conexión distinta. Diseñamos itinerarios privados que respetan tus tiempos y priorizan la inmersión cultural genuina, permitiéndote descubrir la verdadera esencia de este subcontinente con serenidad y confianza.')}
              </p>
            </div>

            <div className="brand-intro__cta">
              <Button
                to={aboutHref}
                variant="outline"
                size="md"
                rightIcon={<ArrowRight size={16} />}
              >
                {t('intro.btn_about', 'Conoce Nuestra Filosofía')}
              </Button>
            </div>

            <CierreMarca variant="light" className="brand-intro__cierre" />
          </div>

          {/* Visual Editorial Composition (Right) — Arch Photo Frame */}
          <div className="brand-intro__visual" aria-hidden="true">
            <MarcoArco
              src={introImage?.src}
              alt={introImage?.alt}
              className="brand-intro__marco"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
