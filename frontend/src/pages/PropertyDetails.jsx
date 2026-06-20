import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BedDouble, Bath, Ruler, Tag, MessageCircle, Phone } from 'lucide-react';
import MobileLayout from '../components/MobileLayout';
import BackHeader from '../components/BackHeader';
import { Heart } from '../components/Icons';
import { Loader, ErrorMessage } from '../components/States';
import * as propertyService from '../services/propertyService';
import * as messageService from '../services/messageService';
import * as bookingService from '../services/bookingService';
import useAuth from '../hooks/useAuth';
import useFavorites from '../hooks/useFavorites';

const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop';

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [messaging, setMessaging] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingGuests, setBookingGuests] = useState(1);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    loadProperty();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function loadProperty() {
    setLoading(true);
    setError('');
    try {
      const data = await propertyService.getPropertyById(id);
      setProperty(data);
    } catch (err) {
      setError(
        err.response?.status === 404
          ? 'This property could not be found.'
          : 'Could not load property details.'
      );
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <MobileLayout withNav={false}>
        <Loader text="Loading property..." />
      </MobileLayout>
    );
  }

  if (error || !property) {
    return (
      <MobileLayout withNav={false}>
        <BackHeader title="Property Details" />
        <ErrorMessage message={error} onRetry={loadProperty} />
      </MobileLayout>
    );
  }

  const image = property.images?.[0] || FALLBACK_IMG;
  const isOwner = user && property.owner?._id === user._id;

  // starts (or continues) a real conversation with the property owner
  const handleMessageOwner = async () => {
    setMessaging(true);
    try {
      const result = await messageService.startConversation(
        property.owner._id,
        `Hi, I'm interested in "${property.title}"`,
        property._id
      );
      navigate(`/messages/${result.conversation._id}`);
    } catch (err) {
      alert(err.response?.data?.message || 'Could not start the conversation. Please try again.');
    } finally {
      setMessaging(false);
    }
  };

  // creates a real booking through the api, which also handles the wallet payment
  const handleBookProperty = async (e) => {
    e.preventDefault();
    if (!bookingDate) {
      alert('Please choose a date for your booking');
      return;
    }

    setBooking(true);
    try {
      const result = await bookingService.createBooking({
        propertyId: property._id,
        date: bookingDate,
        guests: bookingGuests,
        amount: property.price,
        paymentMethod: 'Wallet',
      });
      navigate(`/bookings/${result._id}`);
    } catch (err) {
      alert(err.response?.data?.message || 'Could not create booking. Please try again.');
    } finally {
      setBooking(false);
    }
  };

  return (
    <MobileLayout withNav={false}>
      <div className="relative">
        <img src={image} alt={property.title} className="w-full h-64 object-cover" />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center"
        >
          ←
        </button>
        <button
          onClick={() => toggleFavorite(property._id)}
          className="absolute top-4 right-4 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center"
        >
          <Heart filled={isFavorite(property._id)} className="w-4 h-4" />
        </button>
      </div>

      <div className="px-5 py-5">
        <h1 className="text-xl font-bold text-gray-800">{property.title}</h1>
        <p className="text-gray-400 text-sm mt-1">
          📍 {property.city}
          {property.country ? `, ${property.country}` : ''}
        </p>
        <p className="text-brand-purple font-bold text-xl mt-2">
          {Number(property.price).toLocaleString()} FCFA
          <span className="text-gray-400 text-sm font-normal"> / month</span>
        </p>

        {/* quick facts row */}
        <div className="flex gap-5 mt-4 py-4 border-t border-b border-gray-100">
          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
            <BedDouble className="w-4 h-4" /> {property.bedrooms || 0} Beds
          </div>
          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
            <Bath className="w-4 h-4" /> {property.bathrooms || 0} Baths
          </div>
          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
            <Ruler className="w-4 h-4" /> {property.area || 0}m²
          </div>
          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
            <Tag className="w-4 h-4" /> {property.type}
          </div>
        </div>

        <h2 className="font-semibold text-gray-800 text-sm mt-4 mb-2">Description</h2>
        <p className="text-gray-500 text-sm leading-relaxed">{property.description}</p>

        {/* owner info */}
        <div className="flex items-center justify-between mt-5 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-purple-light flex items-center justify-center text-brand-purple font-bold text-sm">
              {property.owner?.username?.[0]?.toUpperCase() || 'U'}
            </div>
            <div>
              <p className="font-medium text-gray-800 text-sm">{property.owner?.username}</p>
              <p className="text-gray-400 text-xs">Property Owner</p>
            </div>
          </div>
        </div>

        {isOwner ? (
          <button
            onClick={() => navigate(`/edit-property/${property._id}`)}
            className="w-full bg-brand-purple text-white font-semibold py-3.5 rounded-2xl"
          >
            Edit My Listing
          </button>
        ) : (
          <>
            <div className="flex gap-3 mb-3">
              <button
                onClick={handleMessageOwner}
                disabled={messaging}
                className="flex-1 flex items-center justify-center gap-2 border border-brand-purple text-brand-purple font-semibold py-3 rounded-2xl text-sm disabled:opacity-60"
              >
                <MessageCircle className="w-4 h-4" /> {messaging ? 'Starting...' : 'Message'}
              </button>
              <a
                href={property.owner?.phone ? `tel:${property.owner.phone}` : undefined}
                className={`flex-1 flex items-center justify-center gap-2 bg-brand-purple text-white font-semibold py-3 rounded-2xl text-sm ${
                  !property.owner?.phone ? 'opacity-50 pointer-events-none' : ''
                }`}
              >
                <Phone className="w-4 h-4" /> Call
              </a>
            </div>

            {!showBookingForm ? (
              <button
                onClick={() => setShowBookingForm(true)}
                className="w-full bg-brand-purple text-white font-semibold py-3.5 rounded-2xl"
              >
                Book This Property
              </button>
            ) : (
              <form
                onSubmit={handleBookProperty}
                className="bg-white border border-gray-100 rounded-2xl p-4"
              >
                <label className="block text-sm font-medium text-gray-700 mb-1">Booking Date</label>
                <input
                  type="date"
                  value={bookingDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none bg-gray-50 focus:bg-white focus:border-brand-purple mb-3"
                />
                <label className="block text-sm font-medium text-gray-700 mb-1">Guests</label>
                <input
                  type="number"
                  min={1}
                  value={bookingGuests}
                  onChange={(e) => setBookingGuests(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none bg-gray-50 focus:bg-white focus:border-brand-purple mb-4"
                />
                <button
                  type="submit"
                  disabled={booking}
                  className="w-full bg-brand-purple text-white font-semibold py-3 rounded-xl text-sm disabled:opacity-60"
                >
                  {booking ? 'Booking...' : `Confirm Booking - ${Number(property.price).toLocaleString()} FCFA`}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </MobileLayout>
  );
}
