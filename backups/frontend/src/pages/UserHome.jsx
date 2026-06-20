import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Home as HomeIcon, Building2, Hotel, MapPinned, LandPlot } from 'lucide-react';
import MobileLayout from '../components/MobileLayout';
import BottomNav from '../components/BottomNav';
import PropertyCard from '../components/PropertyCard';
import { Loader, ErrorMessage, EmptyState } from '../components/States';
import useAuth from '../hooks/useAuth';
import useFavorites from '../hooks/useFavorites';
import * as propertyService from '../services/propertyService';

// the category filter buttons shown under the wallet card
const categories = [
  { label: 'All', icon: HomeIcon, color: 'bg-brand-purple-light text-brand-purple' },
  { label: 'House', icon: Hotel, color: 'bg-orange-50 text-orange-500' },
  { label: 'Apartment', icon: Building2, color: 'bg-green-50 text-green-600' },
  { label: 'Studio', icon: MapPinned, color: 'bg-pink-50 text-pink-500' },
  { label: 'Land', icon: LandPlot, color: 'bg-yellow-50 text-yellow-600' },
];

export default function UserHome() {
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    loadProperties();
  }, []);

  async function loadProperties() {
    setLoading(true);
    setError('');
    try {
      const data = await propertyService.getProperties();
      setProperties(data);
    } catch {
      setError('Could not load properties. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  // filter properties on the frontend based on the selected category chip
  const filteredProperties =
    activeCategory === 'All'
      ? properties
      : properties.filter((p) => p.type === activeCategory);

  // grab a few unique cities from the loaded properties for the "Popular Cities" row
  const popularCities = [...new Set(properties.map((p) => p.city))].slice(0, 4);

  return (
    <MobileLayout>
      <div className="px-5 pt-12 pb-4">
        {/* greeting header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-brand-purple-light flex items-center justify-center text-brand-purple font-bold">
              {user?.username?.[0]?.toUpperCase() || 'U'}
            </div>
            <div>
              <p className="font-semibold text-gray-800 text-sm">Hello, {user?.username} 👋</p>
              <p className="text-gray-400 text-xs">What are you looking for today?</p>
            </div>
          </div>
          <button className="relative">
            <Bell className="w-5 h-5 text-gray-700" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </div>

        {/* wallet balance card */}
        <div
          onClick={() => navigate('/wallet')}
          className="bg-gradient-to-r from-brand-purple to-[#8a6ce8] rounded-2xl p-4 text-white mb-5 cursor-pointer"
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs text-white/80">Wallet Balance</p>
              <p className="font-bold text-lg mt-0.5">
                {(user?.walletBalance ?? 0).toLocaleString()} FCFA
              </p>
            </div>
            <button className="bg-white text-brand-purple text-xs font-semibold px-3.5 py-1.5 rounded-full">
              Top Up
            </button>
          </div>
        </div>

        {/* category chips */}
        <div className="grid grid-cols-5 gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(cat.label)}
              className="flex flex-col items-center gap-1"
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center ${cat.color} ${
                  activeCategory === cat.label ? 'ring-2 ring-brand-purple' : ''
                }`}
              >
                <cat.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] text-gray-500">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* recommended for you section */}
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold text-gray-800 text-sm">Recommended for you</h2>
          <button onClick={() => navigate('/search')} className="text-brand-purple text-xs font-medium">
            See All
          </button>
        </div>

        {loading && <Loader text="Loading properties..." />}
        {!loading && error && <ErrorMessage message={error} onRetry={loadProperties} />}

        {!loading && !error && filteredProperties.length === 0 && (
          <EmptyState
            title="No properties found"
            subtitle="Try a different category or check back later"
          />
        )}

        {!loading &&
          !error &&
          filteredProperties.slice(0, 5).map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
              layout="card"
              isFavorite={isFavorite(property._id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}

        {/* popular cities */}
        {popularCities.length > 0 && (
          <>
            <div className="flex justify-between items-center mt-4 mb-3">
              <h2 className="font-semibold text-gray-800 text-sm">Popular Cities</h2>
              <button onClick={() => navigate('/search')} className="text-brand-purple text-xs font-medium">
                See All
              </button>
            </div>
            <div className="flex gap-2 flex-wrap mb-4">
              {popularCities.map((city) => (
                <span
                  key={city}
                  className="bg-white border border-gray-100 rounded-full px-3.5 py-1.5 text-xs text-gray-600"
                >
                  {city}
                </span>
              ))}
            </div>
          </>
        )}
      </div>
      <BottomNav />
    </MobileLayout>
  );
}
