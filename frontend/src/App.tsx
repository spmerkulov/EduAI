import { Routes, Route, Navigate } from 'react-router-dom';
import { useAppStore } from '@/store/appStore';

// Layouts
import AppLayout from '@/components/templates/AppLayout';
import AuthLayout from '@/components/templates/AuthLayout';

// Auth pages
import LoginPage from '@/app/auth/login/LoginPage';
import RegisterSchoolPage from '@/app/auth/register-school/RegisterSchoolPage';

// Platform pages
import DashboardPage from '@/app/platform/dashboard/DashboardPage';
import ClassesPage from '@/app/platform/classes/ClassesPage';
import CoursesPage from '@/app/platform/courses/CoursesPage';
import LessonPage from '@/app/platform/lesson/LessonPage';
import SubmissionsPage from '@/app/platform/submissions/SubmissionsPage';
import AnalyticsPage from '@/app/platform/analytics/AnalyticsPage';
import AdminPage from '@/app/platform/admin/AdminPage';

function App() {
  const { user, isLoadingAuth } = useAppStore();

  if (isLoadingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-text-secondary">Загрузка...</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Auth routes */}
      <Route path="/auth" element={<AuthLayout variant="login" />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register-school" element={<RegisterSchoolPage />} />
      </Route>

      {/* Protected platform routes */}
      <Route 
        path="/" 
        element={user ? <AppLayout role={user.role} /> : <Navigate to="/auth/login" />}
      >
        <Route index element={<DashboardPage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="classes" element={<ClassesPage />} />
        <Route path="classes/:id" element={<ClassesPage />} />
        <Route path="courses" element={<CoursesPage />} />
        <Route path="courses/:id" element={<CoursesPage />} />
        <Route path="lesson/:id" element={<LessonPage />} />
        <Route path="submissions" element={<SubmissionsPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="admin/*" element={<AdminPage />} />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<Navigate to={user ? "/dashboard" : "/auth/login"} />} />
    </Routes>
  );
}

export default App;
