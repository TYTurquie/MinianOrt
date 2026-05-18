/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fefdf8',
          100: '#fdf9f0',
          200: '#fae8d3',
          300: '#f6d8b6',
          400: '#f2c899',
          500: '#eeb77c',
          600: '#eaa75c',
          700: '#d98d3a',
          800: '#b87730',
          900: '#8d5824',
        },
        beige: {
          50: '#fefdf8',
          100: '#fdf9f0',
          200: '#fae8d3',
          300: '#f6d8b6',
          400: '#f2c899',
          500: '#eeb77c',
          600: '#e8a857',
          700: '#d98d3a',
          800: '#b87730',
          900: '#8d5824',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
        hebrew: ['David', 'Frank Ruehl', 'serif'],
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
