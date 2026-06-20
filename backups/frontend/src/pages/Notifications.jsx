import { useState, useEffect } from 'react';
import { MessageCircle, Eye, Bell, Building2 } from 'lucide-react';
import MobileLayout from '../components/MobileLayout';
import BackHeader from '../components/BackHeader';
import { Loader, ErrorMessage, EmptyState } from '../components/States';
import * as notificationService from '../services/notificationService';

// maps each notification "type" from the database to an icon + color,
// just for visual variety matching the design
const typeStyles = {
  message: { icon: MessageCircle, color: 'text-blue-500 bg-blue-50' },
  property_viewed: { icon: Eye, color: 'text-purple-500 bg-purple-50' },
  property_updated: { icon: Building2, color: 'text-orange-500 bg-orange-50' },
  system: { icon: Bell, color: 'text-pink-500 bg-pink-50' },
};

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadNotifications();
  }, []);

  async function loadNotifications() {
    setLoading(true);
    setError('');
    try {
      const data = await notificationService.getNotifications();
      setNotifications(data);
    } catch {
      setError('Could not load notifications.');
    } finally {
      setLoading(false);
    }
  }

  const handleMarkAllRead = async () => {
    try {
      await notificationService.markAllAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch {
      alert('Could not mark notifications as read. Please try again.');
    }
  };

  const handleNotificationClick = async (notification) => {
    if (notification.isRead) return;
    try {
      await notificationService.markAsRead(notification._id);
      setNotifications((prev) =>
        prev.map((n) => (n._id === notification._id ? { ...n, isRead: true } : n))
      );
    } catch {
      // not critical if this fails silently, the notification just stays unread
    }
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const diffMins = Math.floor((new Date() - date) / 60000);
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  };

  return (
    <MobileLayout withNav={false}>
      <BackHeader title="Notifications" />

      <div className="px-5 py-4">
        {loading && <Loader text="Loading notifications..." />}
        {!loading && error && <ErrorMessage message={error} onRetry={loadNotifications} />}

        {!loading && !error && notifications.length === 0 && (
          <EmptyState
            title="No notifications yet"
            subtitle="You'll see updates about messages and your properties here"
          />
        )}

        {!loading &&
          !error &&
          notifications.map((n) => {
            const style = typeStyles[n.type] || typeStyles.system;
            const Icon = style.icon;
            return (
              <div
                key={n._id}
                onClick={() => handleNotificationClick(n)}
                className={`flex items-start gap-3 bg-white rounded-2xl p-3 mb-3 shadow-sm border cursor-pointer ${
                  n.isRead ? 'border-gray-100' : 'border-brand-purple-light'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${style.color}`}>
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-800 text-sm">{n.title}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{n.text}</p>
                </div>
                {!n.isRead && <span className="w-2 h-2 bg-brand-purple rounded-full flex-shrink-0 mt-1" />}
                <span className="text-gray-300 text-[11px] flex-shrink-0">{formatTime(n.createdAt)}</span>
              </div>
            );
          })}

        {!loading && !error && notifications.length > 0 && (
          <button
            onClick={handleMarkAllRead}
            className="w-full bg-white border border-gray-200 text-gray-600 font-medium py-3 rounded-2xl text-sm mt-2"
          >
            Mark all as read
          </button>
        )}
      </div>
    </MobileLayout>
  );
}
