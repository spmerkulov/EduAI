/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Брендовые (настраиваются под тенант)
        primary: 'var(--color-primary, #3B82F6)',
        secondary: 'var(--color-secondary, #8B5CF6)',
        // Семантические
        success: '#22C55E',
        warning: '#F59E0B',
        error: '#EF4444',
        // Фон и текст
        background: '#F8FAFC',
        surface: '#FFFFFF',
        text: {
          primary: '#0F172A',
          secondary: '#64748B',
          inverted: '#F8FAFC'
        }
      },
      fontSize: {
        // Базовая шкала (минимум 16px для читаемости)
        'base': ['16px', { lineHeight: '1.5' }],
        'lg': ['18px', { lineHeight: '1.5' }],
        'xl': ['20px', { lineHeight: '1.4' }],
        '2xl': ['24px', { lineHeight: '1.3' }],
        '3xl': ['32px', { lineHeight: '1.2' }],
        // Детский режим: увеличение на 20%
        'base-kid': ['19px', { lineHeight: '1.5' }],
      },
      borderRadius: {
        'soft': '12px',
        'hard': '6px',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0,0,0,0.08)',
        'modal': '0 8px 32px rgba(0,0,0,0.12)',
      }
    },
  },
  plugins: [],
}
