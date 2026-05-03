import React from 'react';
import { AppLayoutProps } from '@/types/ui';
import { useAppStore } from '@/store/appStore';
import { LogOut, User, Settings } from 'lucide-react';

export const AppLayout: React.FC<AppLayoutProps> = ({
  role,
  schoolBranding,
  children,
}) => {
  const { user, logout, branding } = useAppStore();
  
  // Apply branding colors if available
  const primaryColor = schoolBranding?.primaryColor || branding?.primaryColor || '#3B82F6';
  
  React.useEffect(() => {
    // Set CSS variables for branding
    document.documentElement.style.setProperty('--color-primary', primaryColor);
  }, [primaryColor]);
  
  const navigation = getNavigationForRole(role);
  
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              {schoolBranding?.logoUrl ? (
                <img src={schoolBranding.logoUrl} alt="School Logo" className="h-8" />
              ) : (
                <h1 className="text-xl font-bold text-text-primary">EduAI Platform</h1>
              )}
            </div>
            
            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  className="text-text-secondary hover:text-text-primary px-3 py-2 text-sm font-medium transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            
            {/* User menu */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-text-secondary hidden sm:block">
                {user?.name}
              </span>
              <button
                onClick={logout}
                className="p-2 text-text-secondary hover:text-error transition-colors"
                aria-label="Выйти"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>
      
      {/* Mobile navigation */}
      <nav className="md:hidden bg-surface border-b border-gray-200">
        <div className="flex overflow-x-auto px-4 py-2 space-x-4">
          {navigation.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className="whitespace-nowrap text-text-secondary hover:text-text-primary px-3 py-2 text-sm font-medium transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
      
      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      
      {/* Footer */}
      <footer className="bg-surface border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <p className="text-sm text-text-secondary">
              © 2024 EduAI Platform. Все права защищены.
            </p>
            <div className="flex space-x-4">
              <a href="/profile/settings" className="text-sm text-text-secondary hover:text-text-primary">
                Настройки
              </a>
              <a href="/profile" className="text-sm text-text-secondary hover:text-text-primary">
                Профиль
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

function getNavigationForRole(role: string) {
  const commonNav = [
    { path: '/dashboard', label: 'Дашборд' },
  ];
  
  switch (role) {
    case 'platform-admin':
      return [
        ...commonNav,
        { path: '/schools', label: 'Школы' },
        { path: '/licenses', label: 'Лицензии' },
        { path: '/admin', label: 'Админ' },
      ];
    
    case 'school-admin':
      return [
        ...commonNav,
        { path: '/classes', label: 'Классы' },
        { path: '/licenses', label: 'Лицензии' },
        { path: '/analytics', label: 'Аналитика' },
      ];
    
    case 'teacher':
      return [
        ...commonNav,
        { path: '/classes', label: 'Классы' },
        { path: '/courses', label: 'Курсы' },
        { path: '/submissions', label: 'Работы' },
        { path: '/analytics', label: 'Аналитика' },
      ];
    
    case 'student':
      return [
        ...commonNav,
        { path: '/courses', label: 'Курсы' },
        { path: '/submissions/mine', label: 'Мои работы' },
      ];
    
    default:
      return commonNav;
  }
}

export default AppLayout;
