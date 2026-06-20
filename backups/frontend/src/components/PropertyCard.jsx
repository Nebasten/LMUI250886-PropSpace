import { Heart } from './Icons';
import { useNavigate } from 'react-router-dom';

// the placeholder image used whenever a property has no image attached
const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop';

// this card is used everywhere we show a property in a list -
// search results, favorites, recommended, my listings etc.
export default function PropertyCard({ property, onToggleFavorite, isFavorite, layout = 'row' }) {
  const navigate = useNavigate();

  const image = property.images && property.images.length > 0 ? property.images[0] : FALLBACK_IMG;
  const location = property.country ? `${property.city}, ${property.country}` : property.city;

  const goToDetails = () => {
    navigate(`/property/${property._id}`);
  };

  // grid layout used in search results / my favorites (image left, info right)
  if (layout === 'row') {
    return (
      <div
        onClick={goToDetails}
        className="flex bg-white rounded-2xl p-3 mb-3 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition"
      >
        <img
          src={image}
          alt={property.title}
          className="w-24 h-24 rounded-xl object-cover flex-shrink-0"
        />
        <div className="flex-1 ml-3 min-w-0">
          <div className="flex justify-between items-start">
            <h3 className="font-semibold text-gray-800 text-sm truncate pr-2">{property.title}</h3>
            {onToggleFavorite && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(property._id);
                }}
                className="flex-shrink-0"
              >
                <Heart filled={isFavorite} className="w-5 h-5" />
              </button>
            )}
          </div>
          <p className="text-gray-400 text-xs mt-0.5">{location}</p>
          <p className="text-brand-purple font-bold text-sm mt-1">
            {Number(property.price).toLocaleString()} FCFA
          </p>
          <p className="text-xs text-gray-400 mt-0.5">
            {property.type} {property.status === 'Inactive' && (
              <span className="text-red-400">• Inactive</span>
            )}
          </p>
        </div>
      </div>
    );
  }

  // card layout used in "Recommended for you" horizontal-ish stacked cards on home screen
  return (
    <div
      onClick={goToDetails}
      className="flex bg-white rounded-2xl p-2 mb-3 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition"
    >
      <img
        src={image}
        alt={property.title}
        className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
      />
      <div className="flex-1 ml-3 min-w-0 flex flex-col justify-center">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-gray-800 text-sm truncate pr-2">{property.title}</h3>
          {onToggleFavorite && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(property._id);
              }}
            >
              <Heart filled={isFavorite} className="w-5 h-5" />
            </button>
          )}
        </div>
        <p className="text-gray-400 text-xs">{location}</p>
        <p className="text-brand-purple font-bold text-sm">
          {Number(property.price).toLocaleString()} FCFA
        </p>
      </div>
    </div>
  );
}
