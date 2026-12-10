import { useState } from 'react';
import ImagePlaceholder from './ImagePlaceholder';
import './Media.css';

/**
 * Reusable OptimizedImage Component
 * Prevents Cumulative Layout Shift (CLS) via aspect ratios, handles lazy loading and network errors gracefully.
 */
export default function OptimizedImage({
  src,
  alt,
  aspectRatio = '16/9',
  rounded = 'md',
  objectFit = 'cover',
  loading = 'lazy',
  decoding = 'async',
  fallbackLabel = 'Imagen no disponible',
  className = '',
  ...rest
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <ImagePlaceholder
        aspectRatio={aspectRatio}
        label={fallbackLabel}
        className={className}
      />
    );
  }

  const containerClasses = [
    'optimized-image-wrap',
    rounded ? `optimized-image-wrap--rounded-${rounded}` : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  const imgClasses = [
    'optimized-image',
    isLoaded ? 'optimized-image--loaded' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={containerClasses} style={{ aspectRatio }}>
      <img
        src={src}
        alt={alt || ''}
        loading={loading}
        decoding={decoding}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={imgClasses}
        style={{ objectFit }}
        {...rest}
      />
    </div>
  );
}

