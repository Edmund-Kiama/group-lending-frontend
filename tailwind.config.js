/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Primary color palette (Deep Navy - #101828)
        primary: {
          50: '#f0f2f5',
          100: '#e1e4e8',
          200: '#c8cdd4',
          300: '#a3aeb8',
          400: '#768390',
          500: '#5c6b78',
          600: '#4a5568',
          700: '#384250',
          800: '#1f2937',
          900: '#101828', // Main primary color
          950: '#0a0f14',
        },

        // Secondary color palette (Light Gray-Blue)
        secondary: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },

        // Accent color palette (WhatsApp Green - #25D366)
        accent: {
          50: '#e8f8ed',
          100: '#c9f0d6',
          200: '#a2e6bb',
          300: '#70d998',
          400: '#3ecb70',
          500: '#25d366', // Main accent color
          600: '#1db954',
          700: '#159443',
          800: '#127735',
          900: '#0e5f2b',
          950: '#084619',
        },

        // Semantic colors for UI feedback
        success: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },

        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },

        error: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },

        info: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },

        // Muted text color
        muted: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },

        // Surface colors for cards and containers
        surface: {
          light: '#ffffff',
          dark: '#1f2937',
        },
      },

      // Extend text colors with semantic names
      textColor: {
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        accent: 'var(--color-accent)',
        muted: 'var(--color-muted)',
        'primary-light': 'var(--color-primary-light)',
        'secondary-light': 'var(--color-secondary-light)',
      },

      // Extend background colors with semantic names
      backgroundColor: {
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        accent: 'var(--color-accent)',
        muted: 'var(--color-muted)',
        'primary-light': 'var(--color-primary-light)',
        'secondary-light': 'var(--color-secondary-light)',
        surface: 'var(--color-surface)',
      },

      // Extend border colors with semantic names
      borderColor: {
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        accent: 'var(--color-accent)',
        muted: 'var(--color-muted)',
      },

      // Extend box shadow with accent color
      boxShadow: {
        accent: '0 4px 14px 0 rgba(37, 211, 102, 0.39)',
        'accent-lg': '0 10px 25px -5px rgba(37, 211, 102, 0.4)',
      },
    },
  },
  plugins: [],
}
