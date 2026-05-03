// Бизнес-сущности: User, Lesson, AIResponse...

export type UserRole = 'platform-admin' | 'school-admin' | 'teacher' | 'student' | 'parent';

export type AgeGroup = '7-10' | '11-14';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  ageGroup?: AgeGroup;
  schoolId?: string;
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface School {
  id: string;
  name: string;
  logoUrl?: string;
  branding: BrandingConfig;
  licenseCount: number;
  activeLicenses: number;
  createdAt: Date;
}

export interface BrandingConfig {
  primaryColor: string;
  secondaryColor: string;
  logoUrl: string;
  faviconUrl: string;
}

export interface License {
  id: string;
  schoolId: string;
  name: string;
  seatCount: number;
  startDate: Date;
  endDate: Date;
  tariff: 'basic' | 'pro' | 'enterprise';
  status: 'active' | 'expired' | 'suspended';
  accessKey: string;
}

export interface Class {
  id: string;
  name: string;
  teacherId: string;
  schoolId: string;
  studentIds: string[];
  courseIds: string[];
  createdAt: Date;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  coverImageUrl?: string;
  lessonIds: string[];
  ageGroup: AgeGroup;
  estimatedDuration: number; // minutes
  createdAt: Date;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  blocks: LessonBlock[];
  estimatedDuration: number; // minutes
  status: 'draft' | 'published';
  createdAt: Date;
}

export type LessonBlockType = 'theory' | 'video' | 'interactive' | 'ai_tool' | 'quiz' | 'reflection';

export interface LessonBlock {
  id: string;
  type: LessonBlockType;
  title: string;
  content: string;
  order: number;
  aiToolConfig?: AIToolConfig;
  quizQuestions?: QuizQuestion[];
}

export interface AIToolConfig {
  toolType: 'text' | 'image';
  templates: PromptTemplate[];
  moderationEnabled: boolean;
  maxGenerationsPerLesson: number;
}

export interface PromptTemplate {
  id: string;
  title: string;
  description: string;
  prompt: string;
  previewUrl?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface AIResponse {
  id: string;
  lessonId: string;
  studentId: string;
  prompt: string;
  result: string; // text or image URL
  toolType: 'text' | 'image';
  moderationFlagged: boolean;
  createdAt: Date;
}

export interface Submission {
  id: string;
  lessonId: string;
  studentId: string;
  classId: string;
  blocks: {
    blockId: string;
    answer?: string;
    aiResultId?: string;
  }[];
  status: 'in_progress' | 'submitted' | 'reviewed';
  grade?: number;
  feedback?: string;
  submittedAt?: Date;
  reviewedAt?: Date;
}

export type LessonStatus = 'locked' | 'available' | 'in_progress' | 'completed';

export interface StudentProgress {
  studentId: string;
  lessonId: string;
  status: LessonStatus;
  currentBlockIndex?: number;
  completedBlocks: number;
  totalBlocks: number;
  lastActivityAt: Date;
}

export interface ActivityEvent {
  id: string;
  type: 'student_online' | 'student_started_block' | 'student_submitted' | 'ai_request_flagged';
  studentId: string;
  studentName: string;
  timestamp: Date;
  metadata?: Record<string, unknown>;
}
