// Состояние урока (LessonPlayer)

import { create } from 'zustand';
import type { Lesson, LessonBlock, LessonState as LessonStateType } from '@/types/domain';

interface LessonStore {
  state: LessonStateType;
  
  // Actions
  loadLesson: (lessonId: string) => Promise<void>;
  goToBlock: (blockIndex: number) => void;
  nextBlock: () => void;
  prevBlock: () => void;
  completeBlock: (blockId: string, data: unknown) => void;
  completeLesson: () => void;
  retry: () => void;
  reconnect: () => void;
}

export const useLessonStore = create<LessonStore>((set, get) => ({
  state: { status: 'loading' },
  
  loadLesson: async (lessonId: string) => {
    set({ state: { status: 'loading' } });
    
    try {
      // TODO: Replace with actual API call
      // const response = await lessonApi.getLessonById(lessonId);
      
      // Mock for development
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const mockLesson: Lesson = {
        id: lessonId,
        courseId: 'course-1',
        title: 'Урок 1: Введение в ИИ',
        description: 'Первый урок курса',
        order: 1,
        blocks: [
          {
            id: 'block-1',
            type: 'theory',
            title: 'Что такое ИИ?',
            content: 'Искусственный интеллект...',
            order: 0,
          },
          {
            id: 'block-2',
            type: 'ai_tool',
            title: 'Попробуем с ИИ',
            content: 'Создайте что-нибудь с помощью ИИ',
            order: 1,
            aiToolConfig: {
              toolType: 'image',
              templates: [],
              moderationEnabled: true,
              maxGenerationsPerLesson: 5,
            },
          },
        ],
        estimatedDuration: 30,
        status: 'published',
        createdAt: new Date(),
      };
      
      set({ 
        state: { 
          status: 'ready', 
          lesson: mockLesson, 
          currentBlockIndex: 0 
        } 
      });
    } catch (error) {
      set({ 
        state: { 
          status: 'error', 
          message: 'Не удалось загрузить урок', 
          onRetry: () => get().loadLesson(lessonId) 
        } 
      });
    }
  },
  
  goToBlock: (blockIndex: number) => {
    const { state } = get();
    if (state.status === 'ready') {
      set({ 
        state: { 
          ...state, 
          currentBlockIndex: blockIndex 
        } 
      });
    }
  },
  
  nextBlock: () => {
    const { state } = get();
    if (state.status === 'ready') {
      const nextIndex = state.currentBlockIndex + 1;
      const lesson = state.lesson as Lesson;
      if (nextIndex < lesson.blocks.length) {
        set({ state: { ...state, currentBlockIndex: nextIndex } });
      } else {
        get().completeLesson();
      }
    }
  },
  
  prevBlock: () => {
    const { state } = get();
    if (state.status === 'ready') {
      const prevIndex = state.currentBlockIndex - 1;
      if (prevIndex >= 0) {
        set({ state: { ...state, currentBlockIndex: prevIndex } });
      }
    }
  },
  
  completeBlock: (blockId: string, data: unknown) => {
    const { state } = get();
    if (state.status === 'ready') {
      // Сохраняем результат выполнения блока
      console.log('Block completed:', blockId, data);
      // TODO: Save to API
    }
  },
  
  completeLesson: () => {
    const { state } = get();
    if (state.status === 'ready') {
      set({ 
        state: { 
          status: 'completed', 
          summary: { 
            lessonId: (state.lesson as Lesson).id,
            completedAt: new Date()
          } 
        } 
      });
      // TODO: Send completion to API
    }
  },
  
  retry: () => {
    const { state } = get();
    if (state.status === 'error') {
      state.onRetry();
    }
  },
  
  reconnect: () => {
    const { state } = get();
    if (state.status === 'offline') {
      state.onReconnect();
    }
  },
}));
