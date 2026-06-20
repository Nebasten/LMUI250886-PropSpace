import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, User, Lock, Bell, CreditCard, Globe, Moon, Info, LogOut } from 'lucide-react';
import MobileLayout from '../components/MobileLayout';
import BackHeader from '../components/BackHeader';
import useAuth from '../hooks/useAuth';

export default function Settings() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <MobileLayout withNav={false}>
      <BackHeader title="Settings" />

      <div className="px-5 py-4">
        <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50 mb-6">
          <button
            onClick={() => navigate('/edit-profile')}
            className="flex items-center justify-between w-full px-4 py-3.5"
          >
            <div className="flex items-center gap-3">
              <User className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">Account Settings</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </button>

          <button
            onClick={() => navigate('/change-password')}
            className="flex items-center justify-between w-full px-4 py-3.5"
          >
            <div className="flex items-center gap-3">
              <Lock className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">Privacy & Security</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </button>

          <button
            onClick={() => navigate('/notifications')}
            className="flex items-center justify-between w-full px-4 py-3.5"
          >
            <div className="flex items-center gap-3">
              <Bell className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">Notifications</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </button>

          <button className="flex items-center justify-between w-full px-4 py-3.5">
            <div className="flex items-center gap-3">
              <CreditCard className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">Payment Methods</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </button>

          <button className="flex items-center justify-between w-full px-4 py-3.5">
            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">Language</span>
            </div>
            <span className="text-gray-400 text-xs">English</span>
          </button>

          <div className="flex items-center justify-between w-full px-4 py-3.5">
            <div className="flex items-center gap-3">
              <Moon className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">Dark Mode</span>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-10 h-6 rounded-full flex items-center px-0.5 transition ${
                darkMode ? 'bg-brand-purple justify-end' : 'bg-gray-200 justify-start'
              }`}
            >
              <div className="w-5 h-5 bg-white rounded-full shadow" />
            </button>
          </div>

          <button
            onClick={() => navigate('/help')}
            className="flex items-center justify-between w-full px-4 py-3.5"
          >
            <div className="flex items-center gap-3">
              <Info className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">About PropSpace</span>
            </div>
            <span className="text-gray-400 text-xs">Version 1.0.0</span>
          </button>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 w-full text-red-500 font-semibold text-sm py-3"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>
    </MobileLayout>
  );
}
