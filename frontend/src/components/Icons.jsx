import { Heart as HeartIcon } from 'lucide-react';



export function Heart({ filled, className }) {
  return (
    <HeartIcon
      className={className}
      fill={filled ? '#6c4fd8' : 'none'}
      stroke={filled ? '#6c4fd8' : '#9ca3af'}
    />
  );
}
