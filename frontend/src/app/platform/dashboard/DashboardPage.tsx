import React from 'react';
import { useAppStore } from '@/store/appStore';
import { CourseCard } from '@/components/molecules/CourseCard';

export const DashboardPage: React.FC = () => {
  const { user, ageGroup } = useAppStore();
  
  // Mock courses for demonstration
  const courses = [
    {
      id: 'course-1',
      title: 'ИИ в моей жизни',
      description: 'Базовый курс об искусственном интеллекте для школьников',
      coverImageUrl: undefined,
      progress: 35,
      ageGroup: (ageGroup || '11-14') as '7-10' | '11-14',
    },
    {
      id: 'course-2',
      title: 'Основы машинного обучения',
      description: 'Введение в ML алгоритмы и их применение',
      coverImageUrl: undefined,
      progress: 0,
      ageGroup: (ageGroup || '11-14') as '7-10' | '11-14',
    },
    {
      id: 'course-3',
      title: 'Нейросети для творчества',
      description: 'Создавайте изображения и тексты с помощью ИИ',
      coverImageUrl: undefined,
      progress: 0,
      ageGroup: (ageGroup || '11-14') as '7-10' | '11-14',
    },
  ];
  
  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <div className="bg-gradient-to-r from-primary to-secondary rounded-soft p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          {user?.role === 'student' ? `Привет, ${user?.name}!` : 'Добро пожаловать!'}
        </h1>
        <p className="opacity-90">
          {user?.role === 'student' 
            ? 'Продолжи обучение или начни новый курс' 
            : 'Управляйте классами и отслеживайте прогресс учеников'}
        </p>
      </div>
      
      {/* Stats section (for teachers/admins) */}
      {user?.role !== 'student' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface rounded-soft shadow-soft p-6">
            <h3 className="text-sm font-medium text-text-secondary mb-1">Классы</h3>
            <p className="text-3xl font-bold text-text-primary">3</p>
          </div>
          <div className="bg-surface rounded-soft shadow-soft p-6">
            <h3 className="text-sm font-medium text-text-secondary mb-1">Ученики</h3>
            <p className="text-3xl font-bold text-text-primary">45</p>
          </div>
          <div className="bg-surface rounded-soft shadow-soft p-6">
            <h3 className="text-sm font-medium text-text-secondary mb-1">Активные курсы</h3>
            <p className="text-3xl font-bold text-text-primary">5</p>
          </div>
        </div>
      )}
      
      {/* Courses section */}
      <section>
        <h2 className="text-xl font-bold text-text-primary mb-4">
          {user?.role === 'student' ? 'Мои курсы' : 'Доступные курсы'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onContinue={() => console.log('Navigate to course:', course.id)}
            />
          ))}
        </div>
      </section>
      
      {/* Recent activity (for teachers) */}
      {user?.role === 'teacher' && (
        <section>
          <h2 className="text-xl font-bold text-text-primary mb-4">
            Последняя активность
          </h2>
          <div className="bg-surface rounded-soft shadow-soft p-6">
            <ul className="space-y-3">
              <li className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-text-primary">Аня Иванова завершила урок "Введение в ИИ"</span>
                <span className="text-sm text-text-secondary">5 мин назад</span>
              </li>
              <li className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-text-primary">Максим Петров отправил работу</span>
                <span className="text-sm text-text-secondary">15 мин назад</span>
              </li>
              <li className="flex items-center justify-between py-2">
                <span className="text-text-primary">Елена Сидорова начала урок "Нейросети"</span>
                <span className="text-sm text-text-secondary">1 час назад</span>
              </li>
            </ul>
          </div>
        </section>
      )}
    </div>
  );
};

export default DashboardPage;
