import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

// simple header used on screens like Property Details, Edit Property, Settings etc
// where the design shows a back arrow + centered title
export default function BackHeader({ title, rightAction }) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between px-4 py-4 bg-white sticky top-0 z-10 border-b border-gray-50">
      <button
        onClick={() => navigate(-1)}
        className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100"
      >
        <ChevronLeft className="w-5 h-5 text-gray-700" />
      </button>
      <h1 className="font-semibold text-gray-800 text-base">{title}</h1>
      <div className="w-9 h-9 flex items-center justify-center">{rightAction || null}</div>
    </div>
  );
}
