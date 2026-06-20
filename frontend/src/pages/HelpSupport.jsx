import { Search, FileQuestion, CreditCard, User, HelpCircle } from 'lucide-react';
import MobileLayout from '../components/MobileLayout';
import BackHeader from '../components/BackHeader';

const popularTopics = [
  { label: 'How to add a property', icon: FileQuestion },
  { label: 'How to book a ride', icon: FileQuestion },
  { label: 'Payment & Wallet', icon: CreditCard },
  { label: 'Account & Profile', icon: User },
  { label: 'General Questions', icon: HelpCircle },
];

export default function HelpSupport() {
  return (
    <MobileLayout withNav={false}>
      <BackHeader title="Help & Support" />

      <div className="px-5 py-4">
        <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 mb-6">
          <Search className="w-4 h-4 text-gray-400 mr-2" />
          <input
            placeholder="Search help articles..."
            className="flex-1 bg-transparent outline-none text-sm"
          />
        </div>

        <h2 className="font-semibold text-gray-800 text-sm mb-3">Popular Topics</h2>
        <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50 mb-6">
          {popularTopics.map((topic) => (
            <button
              key={topic.label}
              className="flex items-center gap-3 w-full px-4 py-3.5 text-left"
            >
              <topic.icon className="w-4 h-4 text-brand-purple flex-shrink-0" />
              <span className="text-sm text-gray-700">{topic.label}</span>
            </button>
          ))}
        </div>

        <button className="w-full bg-brand-purple text-white font-semibold py-3.5 rounded-2xl">
          Contact Support
        </button>
      </div>
    </MobileLayout>
  );
}
