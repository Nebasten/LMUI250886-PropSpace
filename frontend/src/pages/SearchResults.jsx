import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ArrowUpDown } from 'lucide-react';
import MobileLayout from '../components/MobileLayout';
import BottomNav from '../components/BottomNav';
import PropertyCard from '../components/PropertyCard';
import { Loader, ErrorMessage, EmptyState } from '../components/States';
import * as propertyService from '../services/propertyService';
import useFavorites from '../hooks/useFavorites';

export default function SearchResults() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadResults();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  async function loadResults() {
    setLoading(true);
    setError('');
    try {
      // pull the filters out of the url query string and pass them to the api
      const filters = {};
      if (searchParams.get('city')) filters.city = searchParams.get('city');
      if (searchParams.get('type')) filters.type = searchParams.get('type');
      if (searchParams.get('minPrice')) filters.minPrice = searchParams.get('minPrice');
      if (searchParams.get('maxPrice')) filters.maxPrice = searchParams.get('maxPrice');

      const data = await propertyService.getProperties(filters);
      setProperties(data);
    } catch {
      setError('Could not load search results.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <MobileLayout>
      <div className="flex items-center justify-between px-5 pt-12 pb-4">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100"
        >
          <ChevronLeft className="w-5 h-5 text-gray-700" />
        </button>
        <div className="text-center">
          <p className="font-semibold text-gray-800 text-sm">Search Results</p>
          <p className="text-gray-400 text-xs">{properties.length} properties found</p>
        </div>
        <button className="w-9 h-9 flex items-center justify-center">
          <ArrowUpDown className="w-4 h-4 text-gray-600" />
        </button>
      </div>

      <div className="px-5">
        {loading && <Loader text="Searching properties..." />}
        {!loading && error && <ErrorMessage message={error} onRetry={loadResults} />}

        {!loading && !error && properties.length === 0 && (
          <EmptyState
            title="No properties match your search"
            subtitle="Try adjusting your filters and search again"
          />
        )}

        {!loading &&
          !error &&
          properties.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
              layout="row"
              isFavorite={isFavorite(property._id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
      </div>
      <BottomNav />
    </MobileLayout>
  );
}
