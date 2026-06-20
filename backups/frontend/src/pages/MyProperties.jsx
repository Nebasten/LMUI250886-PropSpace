import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import MobileLayout from '../components/MobileLayout';
import BottomNav from '../components/BottomNav';
import { Loader, ErrorMessage, EmptyState } from '../components/States';
import * as propertyService from '../services/propertyService';

export default function MyProperties() {
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    loadMyListings();
  }, []);

  async function loadMyListings() {
    setLoading(true);
    setError('');
    try {
      const data = await propertyService.getMyListings();
      setProperties(data);
    } catch {
      setError('Could not load your properties.');
    } finally {
      setLoading(false);
    }
  }

  const activeCount = properties.filter((p) => p.status === 'Active').length;
  const inactiveCount = properties.filter((p) => p.status === 'Inactive').length;

  const filtered =
    activeTab === 'All' ? properties : properties.filter((p) => p.status === activeTab);

  return (
    <MobileLayout>
      <div className="px-5 pt-12 pb-2">
        <h1 className="text-xl font-bold text-gray-800 mb-4">My Properties</h1>

        {/* tabs row */}
        <div className="flex gap-5 border-b border-gray-100 mb-4">
          {[
            { key: 'All', label: `All (${properties.length})` },
            { key: 'Active', label: `Active (${activeCount})` },
            { key: 'Inactive', label: `Inactive (${inactiveCount})` },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`pb-2.5 text-sm font-medium ${
                activeTab === tab.key
                  ? 'text-brand-purple border-b-2 border-brand-purple'
                  : 'text-gray-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading && <Loader text="Loading your properties..." />}
        {!loading && error && <ErrorMessage message={error} onRetry={loadMyListings} />}

        {!loading && !error && filtered.length === 0 && (
          <EmptyState
            title="No properties yet"
            subtitle="Tap the + button below to list your first property"
          />
        )}

        {!loading &&
          !error &&
          filtered.map((property) => (
            <div
              key={property._id}
              onClick={() => navigate(`/edit-property/${property._id}`)}
              className="flex bg-white rounded-2xl p-3 mb-3 shadow-sm border border-gray-100 cursor-pointer"
            >
              <img
                src={
                  property.images?.[0] ||
                  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=200&h=200&fit=crop'
                }
                alt={property.title}
                className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
              />
              <div className="flex-1 ml-3 min-w-0">
                <h3 className="font-semibold text-gray-800 text-sm truncate">{property.title}</h3>
                <p className="text-gray-400 text-xs mt-0.5">
                  {property.city}
                  {property.country ? `, ${property.country}` : ''}
                </p>
                <div className="flex justify-between items-center mt-1.5">
                  <p className="text-brand-purple font-bold text-sm">
                    {Number(property.price).toLocaleString()} FCFA
                  </p>
                  <span
                    className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                      property.status === 'Active'
                        ? 'bg-green-50 text-green-600'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {property.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* floating add button matching the mockup */}
      <button
        onClick={() => navigate('/add-property')}
        className="fixed bottom-24 right-6 w-12 h-12 bg-brand-purple rounded-full flex items-center justify-center shadow-lg max-w-md mx-auto"
        style={{ right: 'calc(50% - 13.5rem)' }}
      >
        <Plus className="w-6 h-6 text-white" />
      </button>

      <BottomNav />
    </MobileLayout>
  );
}
