import React from 'react';
import { AuthLayoutProps } from '@/types/ui';

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  variant,
  children,
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Logo */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-text-primary">EduAI Platform</h1>
          <p className="mt-2 text-sm text-text-secondary">
            {variant === 'login' && 'Войдите в свой аккаунт'}
            {variant === 'register' && 'Зарегистрируйте школу'}
            {variant === 'reset' && 'Восстановление пароля'}
          </p>
        </div>
        
        {/* Content */}
        <div className="bg-surface rounded-soft shadow-soft p-8">
          {children}
        </div>
        
        {/* Footer links */}
        <div className="text-center space-y-2">
          {variant === 'login' && (
            <>
              <p className="text-sm text-text-secondary">
                Нет аккаунта?{' '}
                <a href="/auth/register-school" className="text-primary hover:underline">
                  Зарегистрировать школу
                </a>
              </p>
              <p className="text-sm">
                <a href="/auth/reset-password" className="text-text-secondary hover:text-text-primary text-sm">
                  Забыли пароль?
                </a>
              </p>
            </>
          )}
          
          {variant === 'register' && (
            <p className="text-sm text-text-secondary">
              Уже есть аккаунт?{' '}
              <a href="/auth/login" className="text-primary hover:underline">
                Войти
              </a>
            </p>
          )}
          
          {variant === 'reset' && (
            <p className="text-sm">
              <a href="/auth/login" className="text-primary hover:underline text-sm">
                Вернуться ко входу
              </a>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
