import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import MobileLayout from '../components/MobileLayout';
import BackHeader from '../components/BackHeader';
import BottomNav from '../components/BottomNav';

const propertyTypes = ['Any Type', 'House', 'Apartment', 'Studio', 'Land'];
const bedroomOptions = ['Any', '1', '2', '3', '4+'];

export default function SearchFilter() {
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState('');
  const [city, setCity] = useState('');
  const [type, setType] = useState('Any Type');
  const [minPrice, setMinPrice] = useState(50000);
  const [maxPrice, setMaxPrice] = useState(500000);
  const [bedrooms, setBedrooms] = useState('Any');

  const handleApply = () => {
    // build query params and send the user to the results page
    const params = new URLSearchParams();
    if (keyword) params.set('q', keyword);
    if (city) params.set('city', city);
    if (type !== 'Any Type') params.set('type', type);
    params.set('minPrice', minPrice);
    params.set('maxPrice', maxPrice);
    if (bedrooms !== 'Any') params.set('bedrooms', bedrooms);

    navigate(`/search-results?${params.toString()}`);
  };

  const handleReset = () => {
    setKeyword('');
    setCity('');
    setType('Any Type');
    setMinPrice(50000);
    setMaxPrice(500000);
    setBedrooms('Any');
  };

  return (
    <MobileLayout>
      <BackHeader title="Search & Filter" />

      <div className="px-5 py-4">
        {/* search box */}
        <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 mb-5">
          <SearchIcon className="w-4 h-4 text-gray-400 mr-2" />
          <input
            placeholder="Search location, property..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="flex-1 bg-transparent outline-none text-sm"
          />
        </div>

        <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none bg-gray-50 mb-4"
        >
          <option value="">Any Location</option>
          <option value="Douala">Douala</option>
          <option value="Buea">Buea</option>
          <option value="Yaounde">Yaounde</option>
          <option value="Limbe">Limbe</option>
        </select>

        <label className="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none bg-gray-50 mb-4"
        >
          {propertyTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
        <div className="px-1 mb-1">
          <input
            type="range"
            min={0}
            max={1000000}
            step={10000}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-[#6c4fd8]"
          />
        </div>
        <div className="flex justify-between text-xs text-gray-400 mb-5">
          <span>{minPrice.toLocaleString()} FCFA</span>
          <span>{maxPrice.toLocaleString()} FCFA</span>
        </div>

        <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
        <div className="flex gap-2 mb-8">
          {bedroomOptions.map((b) => (
            <button
              key={b}
              onClick={() => setBedrooms(b)}
              className={`flex-1 py-2 rounded-xl text-sm font-medium border ${
                bedrooms === b
                  ? 'bg-brand-purple text-white border-brand-purple'
                  : 'bg-white text-gray-600 border-gray-200'
              }`}
            >
              {b}
            </button>
          ))}
        </div>

        <button
          onClick={handleApply}
          className="w-full bg-brand-purple text-white font-semibold py-3.5 rounded-2xl mb-2"
        >
          Apply Filters
        </button>
        <button
          onClick={handleReset}
          className="w-full text-gray-500 font-medium py-3 text-sm"
        >
          Reset
        </button>
      </div>
      <BottomNav />
    </MobileLayout>
  );
}
