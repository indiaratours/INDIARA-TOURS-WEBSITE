import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";

/**
 * Gallery Page - Fullscreen Lightbox Modal Component
 * Accessible viewer with keyboard listeners (Escape, ArrowLeft, ArrowRight),
 * image counter, title/location caption, and body scroll lock.
 */
export default function GalleryLightbox({
  isOpen,
  images = [],
  currentIndex = 0,
  onClose,
  onPrev,
  onNext,
}) {
  const { t } = useTranslation("gallery");

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        onPrev();
      } else if (e.key === "ArrowRight") {
        onNext();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !images.length) return null;

  const currentImage = images[currentIndex] || images[0];

  return (
    <div
      className="gallery-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={t("ui.lightbox_aria", {
        defaultValue: "Visor ampliado de fotografía",
      })}
    >
      {/* Dark backdrop */}
      <div
        className="gallery-lightbox__backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Close button */}
      <button
        type="button"
        className="gallery-lightbox__close-btn"
        onClick={onClose}
        aria-label={t("lightbox.close_aria")}
      >
        <X size={24} />
      </button>

      {/* Counter indicator */}
      <div className="gallery-lightbox__counter" aria-live="polite">
        <span>{currentIndex + 1}</span> / <span>{images.length}</span>
      </div>

      {/* Stage */}
      <div className="gallery-lightbox__stage">
        {images.length > 1 && (
          <button
            type="button"
            className="gallery-lightbox__nav-btn gallery-lightbox__nav-btn--prev"
            onClick={onPrev}
            aria-label={t("lightbox.prev_aria")}
          >
            <ChevronLeft size={28} />
          </button>
        )}

        <div className="gallery-lightbox__content">
          <img
            src={currentImage.src}
            alt={currentImage.alt || currentImage.title}
            className="gallery-lightbox__img"
          />

          <div className="gallery-lightbox__caption">
            <h3 className="gallery-lightbox__caption-title">
              {currentImage.title}
            </h3>
            {currentImage.location && (
              <span className="gallery-lightbox__caption-location">
                <MapPin size={13} className="text-accent" />
                <span>{currentImage.location}</span>
              </span>
            )}
            {(currentImage.description || currentImage.alt) && (
              <p className="gallery-lightbox__caption-desc">
                {currentImage.description || currentImage.alt}
              </p>
            )}
          </div>
        </div>

        {images.length > 1 && (
          <button
            type="button"
            className="gallery-lightbox__nav-btn gallery-lightbox__nav-btn--next"
            onClick={onNext}
            aria-label={t("lightbox.next_aria")}
          >
            <ChevronRight size={28} />
          </button>
        )}
      </div>
    </div>
  );
}
