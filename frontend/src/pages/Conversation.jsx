import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Send } from 'lucide-react';
import MobileLayout from '../components/MobileLayout';
import BackHeader from '../components/BackHeader';
import { Loader, ErrorMessage } from '../components/States';
import useAuth from '../hooks/useAuth';
import * as messageService from '../services/messageService';

export default function Conversation() {
  const { id } = useParams();
  const { user } = useAuth();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    loadMessages();
    // poll for new messages every 5 seconds so the chat feels somewhat live
    // without needing to set up websockets for this project
    const interval = setInterval(loadMessages, 5000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    // scroll to the bottom whenever messages change
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function loadMessages() {
    try {
      const data = await messageService.getMessages(id);
      setMessages(data);
      setError('');
    } catch {
      setError('Could not load this conversation.');
    } finally {
      setLoading(false);
    }
  }

  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setSending(true);
    const textToSend = newMessage;
    setNewMessage(''); // clear the input right away so it feels responsive

    try {
      const sent = await messageService.sendMessage(id, textToSend);
      setMessages((prev) => [...prev, sent]);
    } catch {
      setError('Could not send your message. Please try again.');
      setNewMessage(textToSend); // put it back so they don't lose what they typed
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <MobileLayout withNav={false}>
        <BackHeader title="Conversation" />
        <Loader text="Loading conversation..." />
      </MobileLayout>
    );
  }

  return (
    <MobileLayout withNav={false}>
      <BackHeader title="Conversation" />

      <div className="flex flex-col h-[calc(100vh-72px)]">
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {error && <ErrorMessage message={error} onRetry={loadMessages} />}

          {!error && messages.length === 0 && (
            <p className="text-center text-gray-400 text-sm mt-8">
              No messages yet. Say hello!
            </p>
          )}

          {messages.map((msg) => {
            const isMine = msg.sender._id === user._id;
            return (
              <div key={msg._id} className={`flex mb-3 ${isMine ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                    isMine
                      ? 'bg-brand-purple text-white rounded-br-sm'
                      : 'bg-white border border-gray-100 text-gray-700 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        <form onSubmit={handleSend} className="flex items-center gap-2 px-4 py-3 bg-white border-t border-gray-100">
          <input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-gray-50 rounded-full px-4 py-2.5 text-sm outline-none border border-gray-200 focus:border-brand-purple"
          />
          <button
            type="submit"
            disabled={sending || !newMessage.trim()}
            className="w-10 h-10 bg-brand-purple rounded-full flex items-center justify-center disabled:opacity-50 flex-shrink-0"
          >
            <Send className="w-4 h-4 text-white" />
          </button>
        </form>
      </div>
    </MobileLayout>
  );
}
