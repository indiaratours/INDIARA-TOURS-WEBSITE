import './BrandComponents.css';

/**
 * FilaHorario - Itinerary schedule row (24h time or Mañana/Tarde/Noche).
 */
export default function FilaHorario({ time, activity, className = '' }) {
  return (
    <div className={`fila-horario ${className}`.trim()}>
      <span className="fila-horario__time">{time}</span>
      <span className="fila-horario__activity">{activity}</span>
    </div>
  );
}
