import { Image as ImageIcon } from 'lucide-react';
import './Media.css';

/**
 * Reusable ImagePlaceholder Component
 * Graceful fallback when image is loading, missing, or fails to fetch.
 */
export default function ImagePlaceholder({
  label = 'Imagen no disponible',
  aspectRatio = '16/9',
  className = '',
  icon: Icon = ImageIcon,
  ...rest
}) {
  return (
    <div
      className={`image-placeholder ${className}`.trim()}
      style={{ aspectRatio }}
      role="img"
      aria-label={label}
      {...rest}
    >
      <span className="image-placeholder__icon" aria-hidden="true">
        <Icon size={28} />
      </span>
      {label && <span className="image-placeholder__label">{label}</span>}
    </div>
  );
}

