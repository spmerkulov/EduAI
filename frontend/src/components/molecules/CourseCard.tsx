import React from 'react';
import { CourseCardProps } from '@/types/ui';
import { Progress } from '@/components/ui/Progress';
import { Button } from '@/components/ui/Button';

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  onContinue,
  className = '',
}) => {
  const hasProgress = course.progress !== undefined && course.progress > 0;
  const isCompleted = course.progress === 100;
  
  return (
    <div 
      className={`
        bg-surface rounded-soft shadow-soft overflow-hidden 
        hover:shadow-md transition-shadow duration-200
        ${className}
      `}
    >
      {/* Cover image or placeholder */}
      <div className="h-40 bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
        {course.coverImageUrl ? (
          <img 
            src={course.coverImageUrl} 
            alt={course.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-white text-center p-4">
            <h3 className="text-lg font-bold">{course.title}</h3>
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="p-5 space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-1">
            {course.title}
          </h3>
          <p className="text-sm text-text-secondary line-clamp-2">
            {course.description}
          </p>
        </div>
        
        {/* Age group badge */}
        <div className="flex items-center">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {course.ageGroup === '7-10' ? '7-10 лет' : '11-14 лет'}
          </span>
        </div>
        
        {/* Progress */}
        {hasProgress && (
          <Progress 
            value={course.progress} 
            showPercentage 
            animated={!isCompleted}
          />
        )}
        
        {/* Action button */}
        <Button
          variant={isCompleted ? 'secondary' : 'primary'}
          size="md"
          onClick={onContinue}
          className="w-full"
        >
          {isCompleted ? 'Повторить' : hasProgress ? 'Продолжить' : 'Начать'}
        </Button>
      </div>
    </div>
  );
};

export default CourseCard;
