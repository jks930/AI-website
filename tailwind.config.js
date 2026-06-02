/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'theme-blue':       '#6366f1', // Indigo (primary)
        'theme-dark':       '#0f172a', // Deep navy
        'theme-purple':     '#8b5cf6',
        'theme-cyan':       '#06b6d4',
        'theme-pink':       '#ec4899',
        'theme-gray':       '#f0f4ff',
        'theme-text':       '#1f2937',
        'theme-light-text': '#6b7280',
      },
      fontFamily: {
        sans:    ['Inter', 'Poppins', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%':       { transform: 'translateY(-15px) rotate(1deg)' },
          '66%':       { transform: 'translateY(-8px) rotate(-1deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%':       { opacity: '0.7', transform: 'scale(1.05)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        'bounce-subtle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':       { transform: 'translateY(-6px)' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      animation: {
        'float':         'float 7s ease-in-out infinite',
        'float-slow':    'float-slow 10s ease-in-out infinite',
        'pulse-glow':    'pulse-glow 4s ease-in-out infinite',
        'shimmer':       'shimmer 3s linear infinite',
        'spin-slow':     'spin-slow 20s linear infinite',
        'bounce-sub':    'bounce-subtle 2.5s ease-in-out infinite',
        'slide-up':      'slide-up 0.6s ease-out both',
        'marquee':       'marquee 30s linear infinite',
      },
      boxShadow: {
        'glow-indigo': '0 0 20px rgba(99,102,241,0.4), 0 0 60px rgba(99,102,241,0.15)',
        'glow-cyan':   '0 0 20px rgba(6,182,212,0.4), 0 0 60px rgba(6,182,212,0.15)',
        'glow-pink':   '0 0 20px rgba(236,72,153,0.3), 0 0 60px rgba(236,72,153,0.1)',
      },
    },
  },
  plugins: [],
}