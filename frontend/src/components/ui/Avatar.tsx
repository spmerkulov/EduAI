import React from 'react';
import { AvatarProps } from '@/types/ui';

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name,
  size = 'md',
  className = '',
}) => {
  const sizeStyles = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-16 h-16 text-base',
  };
  
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
  
  const avatarColor = stringToColor(name);
  
  return (
    <div
      className={`
        inline-flex items-center justify-center rounded-full font-medium
        ${sizeStyles[size]} ${className}
      `}
      style={{ 
        backgroundColor: src ? 'transparent' : avatarColor,
        color: src ? 'inherit' : 'white'
      }}
      title={name}
    >
      {src ? (
        <img
          src={src}
          alt={name}
          className="w-full h-full rounded-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
            (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
          }}
        />
      ) : null}
      <span className={src ? 'sr-only' : ''}>{initials}</span>
    </div>
  );
};

// Helper function to generate consistent colors from names
function stringToColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = hash % 360;
  return `hsl(${hue}, 70%, 50%)`;
}

export default Avatar;
