import { useNavigate } from 'react-router-dom';
import { ChevronRight, User, Building2, Heart, Wallet, Settings, LogOut } from 'lucide-react';
import MobileLayout from '../components/MobileLayout';
import BottomNav from '../components/BottomNav';
import useAuth from '../hooks/useAuth';

const menuItems = [
  { label: 'Edit Profile', icon: User, path: '/edit-profile' },
  { label: 'My Properties', icon: Building2, path: '/my-properties' },
  { label: 'Favorites', icon: Heart, path: '/favorites' },
  { label: 'Wallet', icon: Wallet, path: '/wallet' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <MobileLayout>
      <div className="px-5 pt-12 pb-4">
        <h1 className="text-xl font-bold text-gray-800 text-center mb-5">Profile</h1>

        {/* avatar + basic info */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-20 h-20 rounded-full bg-brand-purple-light flex items-center justify-center text-brand-purple font-bold text-2xl mb-3">
            {user?.username?.[0]?.toUpperCase() || 'U'}
          </div>
          <p className="font-bold text-gray-800">{user?.username}</p>
          <p className="text-gray-400 text-xs mt-0.5">{user?.email}</p>
          {user?.phone && <p className="text-gray-400 text-xs mt-0.5">{user.phone}</p>}
        </div>

        {/* menu list */}
        <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50 mb-6">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="flex items-center justify-between w-full px-4 py-3.5"
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-4.5 h-4.5 text-gray-600" />
                <span className="text-sm text-gray-700">{item.label}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </button>
          ))}
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 w-full text-red-500 font-semibold text-sm py-3"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>
      <BottomNav />
    </MobileLayout>
  );
}
