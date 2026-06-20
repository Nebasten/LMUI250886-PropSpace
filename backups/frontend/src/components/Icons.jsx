import { Heart as HeartIcon } from 'lucide-react';

// custom heart icon that fills in purple when a property is favorited
// wrapped this so we don't have to repeat the fill logic everywhere
export function Heart({ filled, className }) {
  return (
    <HeartIcon
      className={className}
      fill={filled ? '#6c4fd8' : 'none'}
      stroke={filled ? '#6c4fd8' : '#9ca3af'}
    />
  );
}
