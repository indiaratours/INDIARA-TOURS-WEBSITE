import { Compass, RotateCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';
import Button from '../ui/Button';

/**
 * Packages Listing Page - Empty State Component
 * Displayed when no tours match active filter or search criteria.
 */
export default function PackagesEmptyState({ onResetFilters }) {
  const { t } = useTranslation('packages');

  return (
    <section className="packages-empty-state" aria-label="Sin resultados de viajes">
      <Container size="md">
        <div className="packages-empty-state__card">
          <div className="packages-empty-state__icon-box" aria-hidden="true">
            <Compass size={36} className="text-accent" />
          </div>

          <h2 className="packages-empty-state__title">
            {t('empty.title')}
          </h2>

          <p className="packages-empty-state__text">
            {t('empty.description')}
          </p>

          <div className="packages-empty-state__action">
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={onResetFilters}
              leftIcon={<RotateCcw size={16} />}
            >
              {t('empty.btn_reset')}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

