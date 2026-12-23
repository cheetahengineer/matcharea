/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#172B1B',
          hover: '#345A31',
        },
        matcha: {
          DEFAULT: '#648B4B',
          hover: '#52733C',
          soft: '#EAF0E4',
        },
        sage: {
          DEFAULT: '#A8B99A',
          light: '#DCE5D4',
        },
        ivory: '#F7F5EE',
        cream: {
          DEFAULT: '#EAE6D9',
          dark: '#DCD5BF',
        },
        charcoal: {
          DEFAULT: '#292D27',
          muted: '#5A6156',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 24px -6px rgba(23, 43, 27, 0.08)',
        'soft-lg': '0 16px 36px -10px rgba(23, 43, 27, 0.14)',
      },
      keyframes: {
        'price-pop': {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.06)' },
          '100%': { transform: 'scale(1)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'price-pop': 'price-pop 250ms ease-out',
        'fade-up': 'fade-up 500ms ease-out forwards',
      },
    },
  },
  plugins: [],
};