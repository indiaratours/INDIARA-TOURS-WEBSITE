import Container from '../ui/Container';
import PackageCard from './PackageCard';
import SpecialTourCard from './SpecialTourCard';

/**
 * Packages Listing Page - Tour Cards Grid
 * Displays a responsive grid of curated tour cards (standard itineraries & special experiences).
 */
export default function PackageGrid({ tours = [] }) {
  return (
    <section className="package-grid-section" aria-label="Catálogo de viajes disponibles">
      <Container size="xl">
        <div className="package-grid">
          {tours.map((tour) =>
            tour.type === 'special' ? (
              <SpecialTourCard key={tour.id} tour={tour} />
            ) : (
              <PackageCard key={tour.id} tour={tour} />
            )
          )}
        </div>
      </Container>
    </section>
  );
}

