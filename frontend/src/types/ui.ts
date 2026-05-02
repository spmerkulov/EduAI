// Пропсы компонентов, состояния UI

import { AgeGroup, LessonStatus, AIResponse, PromptTemplate } from './domain';

// Состояния для ключевых сценариев

export type LessonState = 
  | { status: 'loading' }
  | { status: 'ready', lesson: unknown, currentBlockIndex: number }
  | { status: 'error', message: string, onRetry: () => void }
  | { status: 'offline', cachedLesson: unknown, onReconnect: () => void }
  | { status: 'completed', summary: unknown };

export type AISandboxState =
  | { status: 'idle' }
  | { status: 'selecting-template', templates: PromptTemplate[] }
  | { status: 'typing', prompt: string, isValid: boolean }
  | { status: 'generating', progress?: number }
  | { status: 'success', result: AIResponse }
  | { status: 'moderation-flagged', reason?: string }
  | { status: 'rate-limited', retryAfter: number }
  | { status: 'error', message: string, canRetry: boolean };

export type StudentListState =
  | { status: 'loading' }
  | { status: 'ready', students: unknown[] }
  | { status: 'empty', message: string, onAdd: () => void }
  | { status: 'error', message: string };

// Пропсы атомов

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export interface InputProps {
  type?: 'text' | 'email' | 'password' | 'number';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  hint?: string;
  disabled?: boolean;
  className?: string;
  label?: string;
}

export interface BadgeProps {
  variant?: 'success' | 'warning' | 'error' | 'info' | 'default';
  icon?: string;
  children: React.ReactNode;
  className?: string;
}

export interface AvatarProps {
  src?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export interface ProgressProps {
  value: number; // 0-100
  label?: string;
  showPercentage?: boolean;
  animated?: boolean;
  className?: string;
}

// Пропсы молекул

export interface CourseCardProps {
  course: {
    id: string;
    title: string;
    description: string;
    coverImageUrl?: string;
    progress?: number;
    ageGroup: AgeGroup;
  };
  onContinue: () => void;
  className?: string;
}

export interface StudentRowProps {
  student: {
    id: string;
    name: string;
    avatarUrl?: string;
    status: LessonStatus;
    progress?: number;
    lastActivityAt?: Date;
  };
  onView: () => void;
  onMessage: () => void;
  className?: string;
}

export interface PromptInputProps {
  onSubmit: (prompt: string) => void;
  templates?: PromptTemplate[];
  disabled?: boolean;
  placeholder?: string;
  className?: string;
}

export interface AIResultCardProps {
  result: AIResponse;
  onSave: () => void;
  onRetry: () => void;
  className?: string;
}

// Пропсы организмов

export interface LessonPlayerProps {
  lessonId: string;
  onComplete: () => void;
  ageGroup: AgeGroup;
}

export interface AISandboxModalProps {
  toolType: 'text' | 'image';
  onSubmit: (result: AIResponse) => void;
  onClose: () => void;
  isOpen: boolean;
}

export interface TeacherDashboardProps {
  classId: string;
  onLaunchLesson: (lessonId: string) => void;
}

export interface LicenseManagerProps {
  onCreate: (data: unknown) => void;
  onInvite: (emails: string[]) => void;
}

// Пропсы шаблонов

export interface AppLayoutProps {
  role: string;
  schoolBranding?: {
    primaryColor: string;
    secondaryColor: string;
    logoUrl: string;
  };
  children: React.ReactNode;
}

export interface AuthLayoutProps {
  variant: 'login' | 'register' | 'reset';
  children: React.ReactNode;
}

export interface ProjectorLayoutProps {
  lesson: unknown;
  currentBlockIndex: number;
  children: React.ReactNode;
}
