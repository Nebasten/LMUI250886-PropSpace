import { useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';
import MobileLayout from '../components/MobileLayout';

// this is the very first screen the user sees when opening the app
// matches "1. SPLASH SCREEN" in the design - purple background, house image, two buttons
export default function Splash() {
  const navigate = useNavigate();

  return (
    <MobileLayout withNav={false}>
      <div className="min-h-screen bg-gradient-to-b from-[#5e3cc4] to-[#7a5de0] flex flex-col px-6 pt-14 pb-8 text-white">
        {/* logo + brand name */}
        <div className="flex items-center gap-2 mb-8">
          <div className="bg-white/15 rounded-xl p-2">
            <Home className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold">PropSpace</span>
        </div>

        <h1 className="text-3xl font-bold leading-snug mb-3">
          Find Your Perfect Space Anytime, Anywhere.
        </h1>

        {/* image placeholder representing the house illustration from the mockup */}
        <div className="flex-1 flex items-center justify-center my-6">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&q=80"
            alt="Modern house"
            className="rounded-2xl w-full h-64 object-cover opacity-90"
          />
        </div>

        <div className="space-y-3">
          <button
            onClick={() => navigate('/signup')}
            className="w-full bg-white text-brand-purple font-semibold py-3.5 rounded-2xl shadow-lg"
          >
            Get Started
          </button>
          <button
            onClick={() => navigate('/login')}
            className="w-full bg-white/10 border border-white/40 text-white font-semibold py-3.5 rounded-2xl"
          >
            Login
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}
