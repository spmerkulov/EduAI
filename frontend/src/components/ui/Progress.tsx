import React from 'react';
import { ProgressProps } from '@/types/ui';

export const Progress: React.FC<ProgressProps> = ({
  value,
  label,
  showPercentage = false,
  animated = false,
  className = '',
}) => {
  const clampedValue = Math.min(Math.max(value, 0), 100);
  
  return (
    <div className={`w-full ${className}`}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className="text-sm font-medium text-text-primary">{label}</span>}
          {showPercentage && (
            <span className="text-sm text-text-secondary">{clampedValue}%</span>
          )}
        </div>
      )}
      <div 
        className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden"
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`
            bg-primary h-2.5 rounded-full transition-all duration-500
            ${animated ? 'animate-pulse' : ''}
          `}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
    </div>
  );
};

export default Progress;
