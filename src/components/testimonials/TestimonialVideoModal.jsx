import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';

/**
 * Helper to normalize and resolve embeddable URLs for YouTube (Shorts & Standard).
 */
const getEmbedUrl = (url) => {
  if (!url) return '';
  const shortsMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);
  if (shortsMatch) {
    return `https://www.youtube.com/embed/${shortsMatch[1]}`;
  }
  const youtuMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (youtuMatch) {
    return `https://www.youtube.com/embed/${youtuMatch[1]}`;
  }
  const watchMatch = url.match(/youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)/);
  if (watchMatch) {
    return `https://www.youtube.com/embed/${watchMatch[1]}`;
  }
  return url;
};

/**
 * Testimonials Page - Video Modal Viewer
 * Fullscreen accessible video modal with keyboard controls (Escape) and body scroll lock.
 * Supports YouTube Shorts, YouTube standard embeds, and local HTML5 video playback.
 * Powered completely by src/locales/{lang}/testimonials.json.
 */
export default function TestimonialVideoModal({ isOpen, testimonial, onClose }) {
  const { t } = useTranslation('testimonials');

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !testimonial) return null;

  const isDirectVideo = testimonial.videoUrl?.endsWith('.mp4') || testimonial.videoUrl?.endsWith('.webm');
  const embedSource = testimonial.videoEmbedUrl || getEmbedUrl(testimonial.videoUrl);

  return (
    <div
      className="testimonial-modal"
      role="dialog"
      aria-modal="true"
      aria-label={t('video_modal.title', { defaultValue: 'Vídeo Testimonio de Viajeros' })}
    >
      <div className="testimonial-modal__backdrop" onClick={onClose} aria-hidden="true" />

      <button
        type="button"
        className="testimonial-modal__close-btn"
        onClick={onClose}
        aria-label={t('video_modal.close_aria', { defaultValue: 'Cerrar modal de vídeo' })}
      >
        <X size={24} />
      </button>

      <div className="testimonial-modal__stage">
        <div className="testimonial-modal__video-box">
          {isDirectVideo ? (
            <video
              src={testimonial.videoUrl}
              controls
              autoPlay={false}
              playsInline
              preload="metadata"
              className="testimonial-modal__video-player"
            >
              Tu navegador no soporta la reproducción de este vídeo.
            </video>
          ) : (
            <iframe
              src={embedSource}
              title={`Testimonio en vídeo de ${testimonial.author}`}
              className="testimonial-modal__video-iframe"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>

        <div className="testimonial-modal__caption">
          <h3 className="testimonial-modal__author">{testimonial.author}</h3>
          <p className="testimonial-modal__trip">
            {testimonial.tripTitle} {testimonial.travelDate ? `· ${testimonial.travelDate}` : ''}
          </p>
        </div>
      </div>
    </div>
  );
}
