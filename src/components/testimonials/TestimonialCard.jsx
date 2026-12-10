import { useTranslation } from "react-i18next";
import { Play, Star, MapPin, Video, MessageSquare } from "lucide-react";
import Card from "../ui/Card";

/**
 * Testimonials Page - Individual Testimonial Card Component
 * Supports text and video reviews with transparent source labeling.
 * Powered completely by src/locales/{lang}/testimonials.json.
 */
export default function TestimonialCard({ testimonial, onPlayVideo }) {
  const { t } = useTranslation("testimonials");
  const isVideo = testimonial.type === "video" && Boolean(testimonial.videoUrl);

  const renderSourceIcon = () => {
    switch (testimonial.source) {
      case "video":
        return <Video size={13} className="text-accent" />;
      default:
        return <MessageSquare size={13} className="text-accent" />;
    }
  };

  const sourceLabel =
    testimonial.source &&
    t(`sources.${testimonial.source}`, {
      defaultValue: testimonial.sourceLabel || "Opinión Directa",
    });

  return (
    <Card variant="default" padding="lg" className="testimonial-card">
      {/* Header: Source Pill */}
      <div className="testimonial-card__header">
        <span className="testimonial-card__source-pill">
          {renderSourceIcon()}
          <span style={{ color: "white" }}>{sourceLabel}</span>
        </span>
      </div>

      {/* Video Preview (if video testimonial) */}
      {isVideo && (
        <div className="testimonial-card__video-preview">
          <img
            src={
              testimonial.videoThumbnail || "/images/hero/hero-taj-mahal.webp"
            }
            alt={testimonial.author}
            className="testimonial-card__video-thumb"
            loading="lazy"
          />
          <button
            type="button"
            className="testimonial-card__play-btn"
            onClick={() => onPlayVideo(testimonial)}
            aria-label={t("ui.play_aria", {
              author: testimonial.author,
              defaultValue: `Reproducir vídeo testimonio de ${testimonial.author}`,
            })}
          >
            <Play size={20} fill="currentColor" />
          </button>
        </div>
      )}

      {/* Star Rating & Numeric Score */}
      {typeof testimonial.rating === "number" && testimonial.rating > 0 && (
        <div
          className="testimonial-card__rating"
          aria-label={t("ui.rating_aria", {
            rating: testimonial.rating,
            defaultValue: `Valoración: ${testimonial.rating} de 5 estrellas`,
          })}
        >
          <div className="testimonial-card__stars" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => {
              const isFilled = i < Math.floor(testimonial.rating);
              const isHalf = !isFilled && i < testimonial.rating;
              return (
                <Star
                  key={i}
                  size={14}
                  className={
                    isFilled || isHalf
                      ? "testimonial-card__star--filled"
                      : "testimonial-card__star--empty"
                  }
                  fill={isFilled || isHalf ? "currentColor" : "none"}
                />
              );
            })}
          </div>
          <span className="testimonial-card__rating-score">
            {testimonial.rating.toFixed(1)}/5
          </span>
        </div>
      )}

      {/* Review Text Body */}
      <blockquote className="testimonial-card__quote">
        <p className="testimonial-card__text">
          &ldquo;{testimonial.reviewText}&rdquo;
        </p>
      </blockquote>

      {/* Author and Trip Meta */}
      <div className="testimonial-card__author-box">
        <div className="testimonial-card__author-details">
          <h3 className="testimonial-card__author-name">
            {testimonial.author}
          </h3>
          <div className="testimonial-card__author-sub">
            {testimonial.country && (
              <span className="testimonial-card__location">
                <MapPin size={12} className="text-accent" />
                <span>{testimonial.country}</span>
              </span>
            )}
            {testimonial.tripTitle && (
              <span className="testimonial-card__trip-title">
                {testimonial.country ? "· " : ""}
                {testimonial.tripTitle}
              </span>
            )}
          </div>
        </div>

        {testimonial.travelDate && (
          <span className="testimonial-card__date">
            {testimonial.travelDate}
          </span>
        )}
      </div>
    </Card>
  );
}
