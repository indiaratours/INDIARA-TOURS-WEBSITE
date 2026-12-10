import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  PackagesHero,
  PackagesIntro,
  PackageFilters,
  PackageGrid,
  PackagesPagination,
  PackagesEmptyState,
  PackagesCTA
} from '../../components/packages';
import { getPublishedTours } from '../../data/tours/tourUtils';
import { useLanguage } from '../../hooks/useLanguage';
import { useSEO } from '../../hooks/useSEO';
import './Packages.css';

const PAGE_SIZE = 6;

/**
 * Packages Listing Page
 * Streamlined discovery catalog with 5 primary categories:
 * All, Northern India, Central-North India, South India, Special Tours.
 */
export default function PackagesPage() {
  const { t } = useTranslation('packages');
  const { currentLanguage } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  // Read initial category parameter from URL if present
  const initialCat = searchParams.get('cat') || 'all';
  const categories = t('categories', { returnObjects: true }) || [];

  // Category Filter State
  const [selectedCategory, setSelectedCategory] = useState(() => {
    const isValid = Array.isArray(categories) && categories.some((c) => c.id === initialCat);
    return isValid ? initialCat : 'all';
  });

  const [currentPage, setCurrentPage] = useState(1);

  // Load all published tours in active language
  const publishedTours = useMemo(() => getPublishedTours(currentLanguage), [currentLanguage]);

  // Load special experience tours from active language locale
  const specialTours = useMemo(() => {
    const list = t('special_tours', { returnObjects: true });
    return Array.isArray(list) ? list : [];
  }, [t]);

  // Compute tour counts per category for the 5 filter tabs
  const categoryCounts = useMemo(() => {
    const counts = {
      all: publishedTours.length + specialTours.length,
      'northern-india': 0,
      'central-north-india': 0,
      'south-india': 0,
      'special-tours': specialTours.length
    };

    publishedTours.forEach((tour) => {
      const cats = Array.isArray(tour.categories)
        ? tour.categories.map((c) => c.toLowerCase())
        : [tour.category?.toLowerCase()].filter(Boolean);

      cats.forEach((cat) => {
        if (counts[cat] !== undefined) {
          counts[cat] += 1;
        }
      });
    });

    return counts;
  }, [publishedTours, specialTours]);

  // Update Page Title, Canonical, and SEO metadata on mount
  useSEO({
    title: t('seo.title'),
    description: t('seo.description'),
    canonicalPath: '/packages'
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);

    if (category === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ cat: category });
    }
  };

  const handleResetFilters = () => {
    handleCategoryChange('all');
  };

  // Filter Algorithm by Category
  const filteredTours = useMemo(() => {
    if (selectedCategory === 'all') {
      return [...publishedTours, ...specialTours];
    }

    if (selectedCategory.toLowerCase() === 'special-tours') {
      return specialTours;
    }

    const targetCat = selectedCategory.toLowerCase();
    return publishedTours.filter((tour) => {
      const tourCats = Array.isArray(tour.categories)
        ? tour.categories.map((c) => c.toLowerCase())
        : [tour.category?.toLowerCase()].filter(Boolean);
      return tourCats.includes(targetCat);
    });
  }, [publishedTours, specialTours, selectedCategory]);

  // Pagination Logic
  const totalResults = filteredTours.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / PAGE_SIZE));
  const paginatedTours = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredTours.slice(start, start + PAGE_SIZE);
  }, [filteredTours, currentPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      const resultsSection = document.getElementById('packages-results');
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="packages-page">
      {/* Section A: Hero with Breadcrumb */}
      <PackagesHero />

      {/* Section B: Editorial Intro */}
      <PackagesIntro />

      {/* Section C: Exactly 5 Category Filters */}
      <PackageFilters
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        totalResults={totalResults}
        categoryCounts={categoryCounts}
      />

      {/* Section D: Results Grid or Empty State */}
      <div id="packages-results">
        {totalResults > 0 ? (
          <>
            <PackageGrid tours={paginatedTours} />
            {totalPages > 1 && (
              <PackagesPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </>
        ) : (
          <PackagesEmptyState onResetFilters={handleResetFilters} />
        )}
      </div>

      {/* Section E: Tailor-made Private Travel CTA */}
      <PackagesCTA />
    </div>
  );
}
