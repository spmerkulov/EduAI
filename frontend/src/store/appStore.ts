// Глобальное состояние приложения (Zustand)

import { create } from 'zustand';
import type { User, School, BrandingConfig, AgeGroup } from '@/types/domain';

interface AppState {
  // Аутентификация
  user: User | null;
  token: string | null;
  isLoadingAuth: boolean;
  
  // Тенант/школа
  school: School | null;
  branding: BrandingConfig | null;
  
  // Возрастная группа (влияет на UI)
  ageGroup: AgeGroup | null;
  
  // Сетевые состояния
  isOffline: boolean;
  lastSyncAt: Date | null;
  
  // Глобальные уведомления
  notifications: Notification[];
  
  // Actions
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setLoadingAuth: (loading: boolean) => void;
  setSchool: (school: School | null) => void;
  setBranding: (branding: BrandingConfig | null) => void;
  setAgeGroup: (ageGroup: AgeGroup | null) => void;
  setOffline: (offline: boolean) => void;
  addNotification: (notification: Notification) => void;
  removeNotification: (id: string) => void;
  logout: () => void;
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  createdAt: Date;
}

export const useAppStore = create<AppState>((set) => ({
  // Initial state
  user: null,
  token: null,
  isLoadingAuth: true,
  school: null,
  branding: null,
  ageGroup: null,
  isOffline: !navigator.onLine,
  lastSyncAt: null,
  notifications: [],
  
  // Actions
  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
  setLoadingAuth: (loading) => set({ isLoadingAuth: loading }),
  setSchool: (school) => set({ school }),
  setBranding: (branding) => set({ branding }),
  setAgeGroup: (ageGroup) => set({ ageGroup }),
  setOffline: (offline) => set({ isOffline: offline }),
  
  addNotification: (notification) => 
    set((state) => ({ 
      notifications: [...state.notifications, notification] 
    })),
  
  removeNotification: (id) => 
    set((state) => ({ 
      notifications: state.notifications.filter(n => n.id !== id) 
    })),
  
  logout: () => set({ 
    user: null, 
    token: null, 
    school: null, 
    branding: null 
  }),
}));

// Хук для отслеживания онлайн-статуса
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    useAppStore.getState().setOffline(false);
    useAppStore.getState().lastSyncAt = new Date();
  });
  
  window.addEventListener('offline', () => {
    useAppStore.getState().setOffline(true);
  });
}
