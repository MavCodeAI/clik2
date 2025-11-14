/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        // ClikXo Color System with theme support
        primary: {
          100: '#F3EAD5', // Light Gold (Hover text, subtle highlights)
          500: '#C19D60', // Muted Gold (Primary CTA, links, key headings)
          700: '#A17F48', // Dark Gold (Active/pressed states)
        },
        neutral: {
          950: '#000000', // Page Background (OLED Pure Black)
          900: '#0A0A0A', // Surface Background
          800: '#1A1A1A', // Card/Component Background
          700: '#2A2A2A', // Hover states
          400: '#A1A1AA', // Body Text
          200: '#E4E4E7', // Heading Text
          100: '#27272A', // Borders / Dividers
        },
        success: '#4ADE80',
        error: '#F87171',
      },
      spacing: {
        'xs': '8px',
        'sm': '16px',
        'md': '24px',
        'lg': '48px',
        'xl': '64px',
        'xxl': '96px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
      },
      boxShadow: {
        'glow-primary': '0 0 16px 0 rgba(193, 157, 96, 0.2)',
        'glow-primary-dark': '0 0 16px 0 rgba(193, 157, 96, 0.3)',
      },
      animation: {
        'float': 'float 2s ease-in-out infinite',
        'fade-in': 'fade-in 0.6s ease-out forwards',
        'slide-up': 'slide-up 0.6s ease-out forwards',
        'scale-in': 'scale-in 0.4s ease-out forwards',
        'theme-transition': 'theme-transition 0.3s ease-in-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'theme-transition': {
          '0%': { opacity: '0.8' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}