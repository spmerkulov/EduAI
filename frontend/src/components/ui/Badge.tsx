import React from 'react';
import { BadgeProps } from '@/types/ui';

export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  icon,
  children,
  className = '',
}) => {
  const variantStyles = {
    default: 'bg-gray-100 text-text-primary',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    error: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800',
  };
  
  return (
    <span 
      className={`
        inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium
        ${variantStyles[variant]} ${className}
      `}
    >
      {icon && <span className="mr-1.5">{icon}</span>}
      {children}
    </span>
  );
};

export default Badge;
