/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#171A2B',
        muted: '#6F7285',
        line: '#ECECF3',
        pink: '#EC4899',
        purple: '#7C3AED',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        serif: ['Georgia', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(23,26,43,.07)',
        'card-hover': '0 8px 30px rgba(23,26,43,.13)',
      },
      keyframes: {
        shimmer: {
          to: { transform: 'translateX(100%)' },
        },
        statusPulse: {
          '50%': { opacity: '0.45', transform: 'scale(0.85)' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.25s infinite',
        statusPulse: 'statusPulse 1.2s ease-in-out infinite',
        fadeIn: 'fadeIn 0.25s ease-out',
      },
    },
  },
  plugins: [],
};
