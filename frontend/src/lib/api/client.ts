// API-клиент (axios instance, interceptors)

import axios, { AxiosInstance, AxiosError } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // для httpOnly cookie
});

// Interceptor для добавления токена
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor для обработки ошибок
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Токен истёк или невалиден
      localStorage.removeItem('auth_token');
      window.location.href = '/auth/login';
    }
    
    if (error.response?.status === 403) {
      // Нет доступа
      console.error('Доступ запрещён');
    }
    
    if (error.response?.status === 500) {
      // Ошибка сервера
      console.error('Ошибка сервера');
    }
    
    return Promise.reject(error);
  }
);

// API методы для основных ресурсов

export const authApi = {
  login: (email: string, password: string) => 
    apiClient.post('/auth/login', { email, password }),
  
  register: (data: unknown) => 
    apiClient.post('/auth/register', data),
  
  logout: () => 
    apiClient.post('/auth/logout'),
  
  resetPassword: (email: string) => 
    apiClient.post('/auth/reset-password', { email }),
};

export const userApi = {
  getProfile: () => apiClient.get('/users/me'),
  updateProfile: (data: unknown) => apiClient.put('/users/me', data),
  getUserById: (id: string) => apiClient.get(`/users/${id}`),
};

export const schoolApi = {
  getSchools: () => apiClient.get('/schools'),
  getSchoolById: (id: string) => apiClient.get(`/schools/${id}`),
  createSchool: (data: unknown) => apiClient.post('/schools', data),
  updateSchool: (id: string, data: unknown) => apiClient.put(`/schools/${id}`, data),
};

export const licenseApi = {
  getLicenses: () => apiClient.get('/licenses'),
  getLicenseById: (id: string) => apiClient.get(`/licenses/${id}`),
  createLicense: (data: unknown) => apiClient.post('/licenses', data),
  inviteTeachers: (licenseId: string, emails: string[]) => 
    apiClient.post(`/licenses/${licenseId}/invite`, { emails }),
};

export const classApi = {
  getClasses: () => apiClient.get('/classes'),
  getClassById: (id: string) => apiClient.get(`/classes/${id}`),
  createClass: (data: unknown) => apiClient.post('/classes', data),
  addStudents: (classId: string, studentIds: string[]) => 
    apiClient.post(`/classes/${classId}/students`, { studentIds }),
  getStudents: (classId: string) => apiClient.get(`/classes/${classId}/students`),
};

export const courseApi = {
  getCourses: () => apiClient.get('/courses'),
  getCourseById: (id: string) => apiClient.get(`/courses/${id}`),
  getLessons: (courseId: string) => apiClient.get(`/courses/${courseId}/lessons`),
};

export const lessonApi = {
  getLessonById: (id: string) => apiClient.get(`/lessons/${id}`),
  getLessonProgress: (lessonId: string) => apiClient.get(`/lessons/${lessonId}/progress`),
  updateProgress: (lessonId: string, data: unknown) => 
    apiClient.put(`/lessons/${lessonId}/progress`, data),
  completeLesson: (lessonId: string) => apiClient.post(`/lessons/${lessonId}/complete`),
};

export const aiApi = {
  generate: (data: { prompt: string; toolType: 'text' | 'image'; lessonId: string }) => 
    apiClient.post('/ai/generate', data),
  getHistory: (lessonId: string) => apiClient.get(`/ai/lessons/${lessonId}/history`),
};

export const submissionApi = {
  getSubmissions: (classId?: string) => 
    apiClient.get('/submissions', { params: { classId } }),
  getSubmissionById: (id: string) => apiClient.get(`/submissions/${id}`),
  submitWork: (data: unknown) => apiClient.post('/submissions', data),
  reviewSubmission: (id: string, data: { grade?: number; feedback?: string }) => 
    apiClient.put(`/submissions/${id}/review`, data),
};

export const analyticsApi = {
  getClassAnalytics: (classId: string) => apiClient.get(`/analytics/class/${classId}`),
  getCourseAnalytics: (courseId: string) => apiClient.get(`/analytics/course/${courseId}`),
  getSchoolAnalytics: () => apiClient.get('/analytics/school'),
};
