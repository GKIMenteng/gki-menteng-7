/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          950: '#2e1065',
        },
        gold: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
        },
        navy: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#102a43',
          950: '#0a1c2e',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 10px 40px -10px rgba(76, 29, 149, 0.25)',
        gold: '0 4px 20px -4px rgba(234, 179, 8, 0.4)',
        soft: '0 2px 8px rgba(16, 42, 67, 0.06), 0 12px 32px -12px rgba(16, 42, 67, 0.16)',
        card: '0 1px 2px rgba(16, 42, 67, 0.04), 0 14px 36px -18px rgba(76, 29, 149, 0.28)',
        'glow-gold': '0 0 0 1px rgba(234, 179, 8, 0.25), 0 14px 44px -12px rgba(234, 179, 8, 0.55)',
        'glow-royal': '0 0 0 1px rgba(124, 58, 237, 0.2), 0 14px 44px -12px rgba(124, 58, 237, 0.55)',
        inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.6)',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.22, 1, 0.36, 1)',
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      letterSpacing: {
        luxe: '0.28em',
      },
      backgroundImage: {
        'gold-sheen': 'linear-gradient(110deg, #facc15 0%, #fef08a 35%, #eab308 60%, #ca8a04 100%)',
        'royal-sheen': 'linear-gradient(120deg, #4c1d95 0%, #7c3aed 45%, #5b21b6 100%)',
        mesh: 'radial-gradient(at 20% 20%, rgba(124,58,237,.25) 0, transparent 55%), radial-gradient(at 80% 10%, rgba(234,179,8,.18) 0, transparent 45%), radial-gradient(at 70% 80%, rgba(76,29,149,.35) 0, transparent 55%)',
      },
      backgroundSize: {
        200: '200% 200%',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -18px, 0)' },
        },
        aurora: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)', opacity: '0.55' },
          '50%': { transform: 'translate3d(4%, -5%, 0) scale(1.18)', opacity: '0.85' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.94)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.45' },
        },
        'ping-slow': {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '80%, 100%': { transform: 'scale(2.4)', opacity: '0' },
        },
        bounceY: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(6px)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 11s ease-in-out infinite',
        aurora: 'aurora 18s ease-in-out infinite',
        shimmer: 'shimmer 2.4s infinite',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.8s ease-out both',
        'scale-in': 'scale-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'gradient-x': 'gradient-x 8s ease infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        'ping-slow': 'ping-slow 2.4s cubic-bezier(0, 0, 0.2, 1) infinite',
        'bounce-y': 'bounceY 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
