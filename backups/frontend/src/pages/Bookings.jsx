import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '../components/MobileLayout';
import BottomNav from '../components/BottomNav';
import { Loader, ErrorMessage, EmptyState } from '../components/States';
import * as bookingService from '../services/bookingService';

const tabs = ['Upcoming', 'Completed', 'Cancelled'];

// maps our booking statuses from the database to which tab they show under
const statusToTab = {
  Pending: 'Upcoming',
  Confirmed: 'Upcoming',
  Completed: 'Completed',
  Cancelled: 'Cancelled',
};

export default function Bookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('Upcoming');

  useEffect(() => {
    loadBookings();
  }, []);

  async function loadBookings() {
    setLoading(true);
    setError('');
    try {
      const data = await bookingService.getMyBookings();
      setBookings(data);
    } catch {
      setError('Could not load your bookings.');
    } finally {
      setLoading(false);
    }
  }

  const filtered = bookings.filter((b) => statusToTab[b.status] === activeTab);

  const statusColor = {
    Pending: 'text-orange-500 bg-orange-50',
    Confirmed: 'text-green-600 bg-green-50',
    Completed: 'text-gray-500 bg-gray-100',
    Cancelled: 'text-red-500 bg-red-50',
  };

  return (
    <MobileLayout>
      <div className="px-5 pt-12 pb-2">
        <h1 className="text-xl font-bold text-gray-800 mb-4">My Bookings</h1>

        <div className="flex gap-2 mb-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium ${
                activeTab === tab
                  ? 'bg-brand-purple text-white'
                  : 'bg-white border border-gray-200 text-gray-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {loading && <Loader text="Loading bookings..." />}
        {!loading && error && <ErrorMessage message={error} onRetry={loadBookings} />}

        {!loading && !error && filtered.length === 0 && (
          <EmptyState title={`No ${activeTab.toLowerCase()} bookings`} subtitle="Bookings you make will show up here" />
        )}

        {!loading &&
          !error &&
          filtered.map((booking) => (
            <div
              key={booking._id}
              onClick={() => navigate(`/bookings/${booking._id}`)}
              className="bg-white rounded-2xl p-3.5 mb-3 border border-gray-100 cursor-pointer"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs text-gray-400">Booking #{booking._id.slice(-4).toUpperCase()}</span>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${statusColor[booking.status]}`}>
                  {booking.status}
                </span>
              </div>
              <p className="font-semibold text-gray-800 text-sm">{booking.property?.title}</p>
              <p className="text-gray-400 text-xs mt-0.5">
                {booking.property?.city}
                {booking.property?.country ? `, ${booking.property.country}` : ''}
              </p>
              <div className="flex justify-between items-center mt-2">
                <span className="text-gray-400 text-xs">
                  {new Date(booking.date).toLocaleDateString()}
                </span>
                <span className="text-brand-purple font-bold text-sm">
                  {Number(booking.amount).toLocaleString()} FCFA
                </span>
              </div>
            </div>
          ))}
      </div>
      <BottomNav />
    </MobileLayout>
  );
}
