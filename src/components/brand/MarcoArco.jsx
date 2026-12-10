import './BrandComponents.css';

/**
 * MarcoArco - Arch-topped photo frame (9999px 9999px 16px 16px).
 * Displays --shadow-media on light surfaces and no shadow on .section-dark.
 */
export default function MarcoArco({
  src = '',
  alt = '',
  placeholderText = 'INDIARA TOURS',
  className = '',
  aspectRatio,
  ...rest
}) {
  const style = aspectRatio ? { aspectRatio } : undefined;

  return (
    <div className={`marco-arco ${className}`.trim()} style={style} {...rest}>
      {src ? (
        <img
          src={src}
          alt={alt}
          className="marco-arco__img"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="marco-arco__placeholder">{placeholderText}</div>
      )}
    </div>
  );
}
