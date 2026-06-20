import { useEffect } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

// basic toast message that auto-dismisses after a few seconds
// used for things like "Property published!" or "Wrong password"
export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!message) return null;

  const isSuccess = type === 'success';

  return (
    <div
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-sm w-[90%] flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-medium
        ${isSuccess ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-600 border border-red-200'}`}
    >
      {isSuccess ? <CheckCircle className="w-4 h-4 flex-shrink-0" /> : <XCircle className="w-4 h-4 flex-shrink-0" />}
      <span>{message}</span>
    </div>
  );
}
