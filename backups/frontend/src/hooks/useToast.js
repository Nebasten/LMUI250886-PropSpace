import { useState } from 'react';

// little helper hook so pages don't all have to manage toast state manually
// usage: const { toast, showToast, hideToast } = useToast();
export default function useToast() {
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const hideToast = () => {
    setToast({ message: '', type: 'success' });
  };

  return { toast, showToast, hideToast };
}
