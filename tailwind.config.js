/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0d0d0f',
          surface: '#141418',
          elevated: '#1b1b21',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        vermilion: {
          DEFAULT: '#ff5722',
          light: '#ff784e',
          deep: '#c2410c',
        },
        dark: {
          DEFAULT: '#0d0d0f',
          bg: '#0d0d0f',
          surface: '#141418',
          card: '#1b1b21',
          border: 'rgba(255, 255, 255, 0.08)',
        },
      },
      fontFamily: {
        poster: ['Anton', 'Impact', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      }
    },
  },
  plugins: [],
}
