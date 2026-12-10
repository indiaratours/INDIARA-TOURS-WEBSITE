import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../../hooks/useLanguage';
import Container from '../../../components/ui/Container';
import SectionHeading from '../../../components/ui/SectionHeading';
import Button from '../../../components/ui/Button';
import TestimonialCard from '../../../components/testimonials/TestimonialCard';
import '../../Testimonials/Testimonials.css';

/**
 * Section 07: Testimonial Preview
 * Reuses the first 3 testimonials displayed on the Testimonials page in exact same order.
 * Powered completely by src/locales/{lang}/testimonials.json.
 */
export default function TestimonialsPreview() {
  const { t } = useTranslation(['home', 'testimonials']);
  const { getLocalizedPath } = useLanguage();
  const rawItems = t('items', { ns: 'testimonials', returnObjects: true }) || [];
  const firstThreeTestimonials = Array.isArray(rawItems) ? rawItems.slice(0, 3) : [];

  return (
    <section className="testimonials-preview-section section-dark" aria-labelledby="testimonials-heading">
      <Container size="xl">
        <SectionHeading
          eyebrow={t('testimonials_preview.eyebrow')}
          title={t('testimonials_preview.title')}
          description={t('testimonials_preview.description')}
          id="testimonials-heading"
          align="center"
        />

        {/* Display exactly the first 3 testimonials from Testimonials page data source */}
        <div className="testimonials-preview__cards">
          {firstThreeTestimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>

        {/* Action Link to Full Testimonials Page */}
        <div className="testimonials-preview__cta">
          <Button
            to={getLocalizedPath('/testimonials')}
            variant="outline"
            size="md"
            rightIcon={<ArrowRight size={16} />}
          >
            {t('testimonials_preview.btn_all')}
          </Button>
        </div>
      </Container>
    </section>
  );
}
