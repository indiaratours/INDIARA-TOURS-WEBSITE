import { useTranslation } from "react-i18next";
import { Maximize2, MapPin } from "lucide-react";

/**
 * Gallery Page - Individual Photo Card Component
 * Responsive image card with hover scaling, location overlay, and click-to-enlarge trigger.
 * Powered completely by src/locales/{lang}/gallery.json.
 */
export default function GalleryCard({ image, index, onImageClick }) {
  const { t } = useTranslation("gallery");

  return (
    <article className="gallery-card">
      <button
        type="button"
        className="gallery-card__btn"
        onClick={() => onImageClick(index)}
        aria-label={t("ui.zoom_aria", {
          title: image.title,
          location: image.location,
          defaultValue: `Ampliar imagen: ${image.title} (${image.location})`,
        })}
      >
        {/* Main Image */}
        <img
          src={image.src}
          alt={image.alt || image.title}
          className="gallery-card__img"
          loading="lazy"
          decoding="async"
        />

        {/* Hover / Focus Overlay with Details */}
        <div className="gallery-card__overlay">
          <div className="gallery-card__zoom-indicator">
            <Maximize2 size={16} />
            <span>
              {t("ui.view_photo", { defaultValue: "Ver fotografía" })}
            </span>
          </div>

          <div className="gallery-card__details">
            <h3 className="gallery-card__title">{image.title}</h3>
            {image.location && (
              <span className="gallery-card__location">
                <MapPin
                  size={13}
                  className="text-accent gallery-card__location"
                />
                <span>{image.location}</span>
              </span>
            )}
          </div>
        </div>
      </button>
    </article>
  );
}
