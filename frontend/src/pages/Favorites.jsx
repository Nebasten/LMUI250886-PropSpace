import MobileLayout from '../components/MobileLayout';
import BottomNav from '../components/BottomNav';
import PropertyCard from '../components/PropertyCard';
import { Loader, EmptyState } from '../components/States';
import useFavorites from '../hooks/useFavorites';

export default function Favorites() {
  const { favoriteProperties, loading, isFavorite, toggleFavorite } = useFavorites();

  return (
    <MobileLayout>
      <div className="px-5 pt-12 pb-4">
        <h1 className="text-xl font-bold text-gray-800 mb-4">My Favorites</h1>

        {loading && <Loader text="Loading favorites..." />}

        {!loading && favoriteProperties.length === 0 && (
          <EmptyState
            title="No favorites yet"
            subtitle="Tap the heart icon on any property to save it here"
          />
        )}

        {!loading &&
          favoriteProperties.map((property) => (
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
