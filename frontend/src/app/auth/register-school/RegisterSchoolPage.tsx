import React from 'react';

export const RegisterSchoolPage: React.FC = () => {
  return (
    <div className="text-center py-12">
      <h2 className="text-xl font-semibold text-text-primary mb-4">
        Регистрация школы
      </h2>
      <p className="text-text-secondary mb-6">
        Страница регистрации школы будет доступна вскоре.
      </p>
      <a href="/auth/login" className="text-primary hover:underline">
        Вернуться ко входу
      </a>
    </div>
  );
};

export default RegisterSchoolPage;
