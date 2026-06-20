import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '../components/MobileLayout';
import BottomNav from '../components/BottomNav';
import { Loader, ErrorMessage, EmptyState } from '../components/States';
import useAuth from '../hooks/useAuth';
import * as messageService from '../services/messageService';

// real conversation list, pulled from the database - no mock data here.
// each conversation shows the other participant, the last message, and when it was sent
export default function Messages() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadConversations();
  }, []);

  async function loadConversations() {
    setLoading(true);
    setError('');
    try {
      const data = await messageService.getConversations();
      setConversations(data);
    } catch {
      setError('Could not load your messages.');
    } finally {
      setLoading(false);
    }
  }

  // figures out who the "other person" in the conversation is, since
  // participants is an array of both users
  const getOtherParticipant = (conversation) => {
    return conversation.participants.find((p) => p._id !== user._id) || conversation.participants[0];
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  };

  return (
    <MobileLayout>
      <div className="px-5 pt-12 pb-4">
        <h1 className="text-xl font-bold text-gray-800 mb-4">Messages</h1>

        {loading && <Loader text="Loading messages..." />}
        {!loading && error && <ErrorMessage message={error} onRetry={loadConversations} />}

        {!loading && !error && conversations.length === 0 && (
          <EmptyState
            title="No messages yet"
            subtitle="Start a conversation from any property's details page"
          />
        )}

        {!loading &&
          !error &&
          conversations.map((conv) => {
            const other = getOtherParticipant(conv);
            return (
              <div
                key={conv._id}
                onClick={() => navigate(`/messages/${conv._id}`)}
                className="flex items-center gap-3 bg-white rounded-2xl p-3 mb-3 shadow-sm border border-gray-100 cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-brand-purple-light flex items-center justify-center text-brand-purple font-bold flex-shrink-0 overflow-hidden">
                  {other?.avatar ? (
                    <img src={other.avatar} alt={other.username} className="w-full h-full object-cover" />
                  ) : (
                    other?.username?.[0]?.toUpperCase() || '?'
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline">
                    <p className="font-semibold text-gray-800 text-sm">{other?.username || 'Unknown user'}</p>
                    <span className="text-gray-400 text-[11px]">{formatTime(conv.lastMessageAt)}</span>
                  </div>
                  <p className="text-gray-400 text-xs truncate mt-0.5">
                    {conv.lastMessage || 'No messages yet'}
                  </p>
                </div>
              </div>
            );
          })}
      </div>
      <BottomNav />
    </MobileLayout>
  );
}
