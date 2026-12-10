import { useTranslation } from 'react-i18next';
import HeroSection from './components/HeroSection';
import BrandIntroduction from './components/BrandIntroduction';
import WhyTravelWithUs from './components/WhyTravelWithUs';
import FeaturedExperiences from './components/FeaturedExperiences';
import DestinationShowcase from './components/DestinationShowcase';
import EditorialBanner from './components/EditorialBanner';
import TestimonialsPreview from './components/TestimonialsPreview';
import HomeFAQ from './components/HomeFAQ';
import FinalCTA from './components/FinalCTA';
import { useSEO, getTravelAgencySchema } from '../../hooks/useSEO';
import './Home.css';

/**
 * Phase 04 / Phase 14: Home Page - India con Sky
 * Premium, cinematic landing page composing 9 modular sections with authentic SEO & JSON-LD.
 */
export default function HomePage() {
  const { t } = useTranslation('home');

  useSEO({
    title: t('seo.title', 'India con Sky | Viajes Exclusivos y Personalizados por la India'),
    description: t('seo.description', 'Descubre la magia de la India con viajes privados, itinerarios a medida y guías de habla hispana. Delhi, Rajasthan, Varanasi, Taj Mahal y Kerala.'),
    canonicalPath: '/',
    schema: getTravelAgencySchema()
  });

  return (
    <div className="home-page">
      {/* Section 01: Cinematic Hero */}
      <HeroSection />

      {/* Section 02: Brand Introduction */}
      <BrandIntroduction />

      {/* Section 03: Why Travel With India con Sky */}
      <WhyTravelWithUs />

      {/* Section 04: Featured Travel Experiences */}
      <FeaturedExperiences />

      {/* Section 05: India Destinations / Travel Inspiration */}
      <DestinationShowcase />

      {/* Section 06: India Travel Experience / Editorial Banner */}
      <EditorialBanner />

      {/* Section 07: Testimonial Preview */}
      <TestimonialsPreview />

      {/* Section 08: Home Page FAQ */}
      <HomeFAQ />

      {/* Section 09: Final Closing Call-to-Action */}
      <FinalCTA />
    </div>
  );
}
