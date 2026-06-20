import { NavLink } from 'react-router-dom';
import { Home, Search, PlusCircle, MessageCircle, User } from 'lucide-react';

// this is the bottom nav bar that shows on the main app screens,
// matches the 5 icons from the design: Home, Search, Add, Messages, Profile
const tabs = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/add-property', label: 'Add', icon: PlusCircle },
  { to: '/messages', label: 'Messages', icon: MessageCircle },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-between px-4 py-2 max-w-md mx-auto shadow-[0_-2px_10px_rgba(0,0,0,0.03)]">
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={({ isActive }) =>
            `flex flex-col items-center flex-1 py-1.5 text-[11px] ${
              isActive ? 'text-brand-purple' : 'text-gray-400'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <tab.icon
                className="w-5 h-5 mb-0.5"
                strokeWidth={isActive ? 2.4 : 2}
              />
              {tab.label}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
