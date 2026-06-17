import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/**/*.{vue,js,ts}',
    './pages/**/*.vue',
    './layouts/**/*.vue',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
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
        ping: {
          base: '#090d16',
          surface: '#131924',
          surfaceLight: '#1d2536',
          blue: '#0284c7',
          blueGlow: 'rgba(2, 132, 199, 0.3)',
          red: '#f43f5e',
          redGlow: 'rgba(244, 63, 94, 0.3)',
          purple: '#a855f7',
          purpleGlow: 'rgba(168, 85, 247, 0.3)',
        },
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%, 60%': { transform: 'translateX(-6px)' },
          '40%, 80%': { transform: 'translateX(6px)' },
        },
        bar: {
          '0%, 100%': { transform: 'scaleY(0.4)', opacity: '0.5' },
          '50%': { transform: 'scaleY(1)', opacity: '1' },
        },
      },
      animation: {
        shake: 'shake 0.4s ease-in-out',
        bar: 'bar 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config