import { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  GalleryHero,
  GalleryGrid,
  GalleryLightbox,
  GalleryPagination,
  GalleryCTA
} from '../../components/gallery';
import { useSEO } from '../../hooks/useSEO';
import './Gallery.css';

const PAGE_SIZE = 8;

/**
 * Gallery Page - Phase 08 / Phase 14
 * Visual inspiration showcase featuring responsive image grid,
 * pagination controls, and an accessible fullscreen lightbox modal.
 * Powered completely by src/locales/{lang}/gallery.json.
 */
export default function GalleryPage() {
  const { t } = useTranslation('gallery');
  const [currentPage, setCurrentPage] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Set document title, canonical, and meta description
  useSEO({
    title: t('seo.title'),
    description: t('seo.description'),
    canonicalPath: '/gallery'
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Retrieve localized gallery items
  const galleryItems = useMemo(() => {
    const raw = t('items', { returnObjects: true });
    return Array.isArray(raw) ? raw : [];
  }, [t]);

  // Pagination calculation
  const totalResults = galleryItems.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / PAGE_SIZE));
  const paginatedImages = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return galleryItems.slice(start, start + PAGE_SIZE);
  }, [galleryItems, currentPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      const gridSection = document.getElementById('gallery-grid-panel');
      if (gridSection) {
        gridSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  // Lightbox handlers (maps local paginated index to overall image list index)
  const handleOpenLightbox = (indexInPage) => {
    const globalIndex = (currentPage - 1) * PAGE_SIZE + indexInPage;
    setLightboxIndex(globalIndex);
    setLightboxOpen(true);
  };

  const handleCloseLightbox = () => {
    setLightboxOpen(false);
  };

  const handlePrevLightbox = () => {
    setLightboxIndex((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
  };

  const handleNextLightbox = () => {
    setLightboxIndex((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <main className="gallery-page" id="main-content">
      {/* 1. Introductory Header with High-Contrast Atmosphere */}
      <GalleryHero />

      {/* 2. Responsive Image Grid */}
      <GalleryGrid
        images={paginatedImages}
        onImageClick={handleOpenLightbox}
      />

      {/* 3. Pagination Controls (Hidden when totalPages <= 1) */}
      <GalleryPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      {/* 4. Action-Driving Closer */}
      <GalleryCTA />

      {/* 5. Accessible Fullscreen Lightbox Modal */}
      <GalleryLightbox
        isOpen={lightboxOpen}
        images={galleryItems}
        currentIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onPrev={handlePrevLightbox}
        onNext={handleNextLightbox}
      />
    </main>
  );
}
