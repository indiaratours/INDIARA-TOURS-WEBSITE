import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';
import GalleryCard from './GalleryCard';

/**
 * Gallery Page - Grid Container Component
 * Responsive layout container rendering photo cards with consistent spacing.
 * Powered completely by src/locales/{lang}/gallery.json.
 */
export default function GalleryGrid({ images = [], onImageClick }) {
  const { t } = useTranslation('gallery');

  return (
    <section
      id="gallery-grid-panel"
      className="gallery-grid-section"
      role="tabpanel"
      aria-label={t('ui.grid_aria', { defaultValue: 'Fotografías de la galería' })}
    >
      <Container size="xl">
        <div className="gallery-grid">
          {images.map((image, index) => (
            <GalleryCard
              key={image.id}
              image={image}
              index={index}
              onImageClick={onImageClick}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
