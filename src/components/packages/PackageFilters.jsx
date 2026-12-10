import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';

/**
 * Packages Listing Page - Category Filters Component
 * Exactly 5 luxury filters: All, Northern India, Central-North India, South India, Special Tours.
 * Fully accessible (tablist / tabs) and responsive on desktop and mobile.
 * Powered completely by src/locales/{lang}/packages.json.
 */
export default function PackageFilters({
  selectedCategory = 'all',
  onCategoryChange,
  totalResults = 0,
  categoryCounts = {}
}) {
  const { t } = useTranslation('packages');
  const categories = t('categories', { returnObjects: true }) || [];

  return (
    <section className="package-filters" aria-label={t('filters_aria', { defaultValue: 'Filtros por categoría de viaje' })}>
      <Container size="xl">
        <div className="package-filters__nav" role="tablist" aria-label={t('categories_aria', { defaultValue: 'Categorías de viajes' })}>
          {Array.isArray(categories) && categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] ?? 0;
            const label = cat.label || t(`filters.${cat.id}`);

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                id={`filter-tab-${cat.id}`}
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                className={`package-filters__tab ${isSelected ? 'package-filters__tab--active' : ''}`}
                onClick={() => onCategoryChange(cat.id)}
              >
                <span className="package-filters__tab-label">{label}</span>
                <span className="package-filters__tab-count" aria-label={`${count} viajes disponibles`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Results Count Meta Bar */}
        <div className="package-filters__meta-bar">
          <p className="package-filters__results-count" role="status" aria-live="polite">
            {t('results.showing')}{' '}
            <span className="package-filters__count-number">{totalResults}</span>{' '}
            {t('results.tours')}
          </p>
        </div>
      </Container>
    </section>
  );
}
