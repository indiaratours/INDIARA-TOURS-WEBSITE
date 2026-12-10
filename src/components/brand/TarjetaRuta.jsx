import './BrandComponents.css';

/**
 * TarjetaRuta - Route row card designed for dark wine (.section-dark) backgrounds.
 */
export default function TarjetaRuta({
  number,
  name,
  cities = [],
  duration,
  className = '',
}) {
  const formattedCities = Array.isArray(cities) ? cities.join(' · ') : cities;

  return (
    <div className={`tarjeta-ruta ${className}`.trim()}>
      <span className="tarjeta-ruta__number">{number}</span>
      <div className="tarjeta-ruta__info">
        <span className="tarjeta-ruta__name">{name}</span>
        {formattedCities && (
          <span className="tarjeta-ruta__cities">{formattedCities}</span>
        )}
      </div>
      {duration && <span className="tarjeta-ruta__duration">{duration}</span>}
    </div>
  );
}
