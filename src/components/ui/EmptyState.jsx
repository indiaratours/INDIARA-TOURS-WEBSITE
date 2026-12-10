import { Compass } from 'lucide-react';
import './EmptyState.css';

/**
 * Reusable EmptyState Component
 * Displays friendly placeholder when search, filter, or catalog returns no items.
 */
export default function EmptyState({
  icon: Icon = Compass,
  title = 'No hay resultados disponibles',
  description = 'No se han encontrado elementos para los criterios seleccionados.',
  action = null,
  className = '',
  ...rest
}) {
  return (
    <div className={`empty-state ${className}`.trim()} {...rest}>
      <div className="empty-state__icon-wrap" aria-hidden="true">
        <Icon size={32} />
      </div>
      <h3 className="empty-state__title">{title}</h3>
      <p className="empty-state__description">{description}</p>
      {action && <div className="empty-state__action">{action}</div>}
    </div>
  );
}

