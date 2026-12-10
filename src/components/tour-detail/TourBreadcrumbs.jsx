import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import Container from '../ui/Container';

/**
 * Individual Tour Detail - Breadcrumbs Navigation
 * Accessible hierarchical trail: Inicio / Viajes / [Tour Title]
 */
export default function TourBreadcrumbs({ tourTitle }) {
  const { t } = useTranslation('tours');
  const { getLocalizedPath } = useLanguage();

  return (
    <nav aria-label={t('ui.breadcrumbs_aria', { defaultValue: 'Miga de pan' })} className="tour-breadcrumbs">
      <Container size="xl">
        <ol className="tour-breadcrumbs__list">
          <li>
            <Link to={getLocalizedPath('/')} className="tour-breadcrumbs__link">
              {t('ui.breadcrumbs_home')}
            </Link>
          </li>
          <li aria-hidden="true" className="tour-breadcrumbs__separator">
            <ChevronRight size={14} />
          </li>
          <li>
            <Link to={getLocalizedPath('/packages')} className="tour-breadcrumbs__link">
              {t('ui.breadcrumbs_packages')}
            </Link>
          </li>
          <li aria-hidden="true" className="tour-breadcrumbs__separator">
            <ChevronRight size={14} />
          </li>
          <li aria-current="page" className="tour-breadcrumbs__current">
            {tourTitle}
          </li>
        </ol>
      </Container>
    </nav>
  );
}

