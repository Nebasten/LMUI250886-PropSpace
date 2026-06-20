import { Home as HomeIcon } from 'lucide-react';

// simple spinner shown while data is loading - used on most pages
export function Loader({ text = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="w-8 h-8 border-3 border-gray-200 border-t-brand-purple rounded-full animate-spin mb-3" />
      <p className="text-gray-400 text-sm">{text}</p>
    </div>
  );
}

// generic error message box, shows when an api call fails
export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
      <p className="text-red-500 text-sm mb-3">{message || 'Something went wrong. Please try again.'}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="text-brand-purple text-sm font-medium underline"
        >
          Try again
        </button>
      )}
    </div>
  );
}

// shown when a list has no data, like no properties found, no favorites yet etc
export function EmptyState({ title, subtitle, icon }) {
  const Icon = icon || HomeIcon;
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-14 h-14 rounded-full bg-brand-purple-light flex items-center justify-center mb-3">
        <Icon className="w-6 h-6 text-brand-purple" />
      </div>
      <p className="text-gray-700 font-medium text-sm">{title}</p>
      {subtitle && <p className="text-gray-400 text-xs mt-1">{subtitle}</p>}
    </div>
  );
}
