import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MobileLayout from '../components/MobileLayout';
import BackHeader from '../components/BackHeader';
import { Loader, ErrorMessage } from '../components/States';
import * as bookingService from '../services/bookingService';

export default function BookingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    loadBooking();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function loadBooking() {
    setLoading(true);
    setError('');
    try {
      const data = await bookingService.getBookingById(id);
      setBooking(data);
    } catch {
      setError('Could not load this booking.');
    } finally {
      setLoading(false);
    }
  }

  const handleCancel = async () => {
    const confirmed = window.confirm('Are you sure you want to cancel this booking?');
    if (!confirmed) return;

    setUpdating(true);
    try {
      const updated = await bookingService.updateBookingStatus(id, 'Cancelled');
      setBooking((prev) => ({ ...prev, status: updated.status }));
    } catch (err) {
      alert(err.response?.data?.message || 'Could not cancel booking');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <MobileLayout withNav={false}>
        <BackHeader title="Booking Details" />
        <Loader text="Loading booking..." />
      </MobileLayout>
    );
  }

  if (error || !booking) {
    return (
      <MobileLayout withNav={false}>
        <BackHeader title="Booking Details" />
        <ErrorMessage message={error} onRetry={loadBooking} />
      </MobileLayout>
    );
  }

  const statusColor = {
    Pending: 'text-orange-500 bg-orange-50',
    Confirmed: 'text-green-600 bg-green-50',
    Completed: 'text-gray-500 bg-gray-100',
    Cancelled: 'text-red-500 bg-red-50',
  };

  const canCancel = booking.status === 'Pending' || booking.status === 'Confirmed';

  return (
    <MobileLayout withNav={false}>
      <BackHeader title="Booking Details" />

      <div className="px-5 py-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-500">Booking #{booking._id.slice(-4).toUpperCase()}</span>
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColor[booking.status]}`}>
            {booking.status}
          </span>
        </div>

        <div className="flex gap-3 bg-white rounded-2xl p-3 border border-gray-100 mb-5">
          <img
            src={
              booking.property?.images?.[0] ||
              'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=200&h=200&fit=crop'
            }
            alt={booking.property?.title}
            className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
          />
          <div>
            <p className="font-semibold text-gray-800 text-sm">{booking.property?.title}</p>
            <p className="text-gray-400 text-xs mt-0.5">
              {booking.property?.city}
              {booking.property?.country ? `, ${booking.property.country}` : ''}
            </p>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Date</span>
            <span className="text-gray-800 font-medium">
              {new Date(booking.date).toLocaleDateString()}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Guests</span>
            <span className="text-gray-800 font-medium">{booking.guests} People</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Amount</span>
            <span className="text-gray-800 font-medium">
              {Number(booking.amount).toLocaleString()} FCFA
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Payment Method</span>
            <span className="text-gray-800 font-medium">{booking.paymentMethod}</span>
          </div>
          <div className="border-t border-gray-100 pt-3 flex justify-between">
            <span className="text-gray-700 font-semibold text-sm">Total Amount</span>
            <span className="text-brand-purple font-bold text-base">
              {Number(booking.amount).toLocaleString()} FCFA
            </span>
          </div>
        </div>

        {canCancel ? (
          <div className="flex gap-3">
            <button
              onClick={handleCancel}
              disabled={updating}
              className="flex-1 border border-red-300 text-red-500 font-semibold py-3 rounded-2xl text-sm disabled:opacity-60"
            >
              {updating ? 'Cancelling...' : 'Cancel Booking'}
            </button>
            <button
              onClick={() => navigate(`/messages`)}
              className="flex-1 bg-brand-purple text-white font-semibold py-3 rounded-2xl text-sm"
            >
              Contact Host
            </button>
          </div>
        ) : (
          <button
            onClick={() => navigate(`/property/${booking.property?._id}`)}
            className="w-full bg-brand-purple text-white font-semibold py-3 rounded-2xl text-sm"
          >
            View Property
          </button>
        )}
      </div>
    </MobileLayout>
  );
}
