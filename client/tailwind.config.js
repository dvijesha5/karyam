/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#14B8A6', // teal-500
          DEFAULT: '#0D9488', // teal-600
          dark: '#0F766E', // teal-700
        },
        accent: {
          light: '#34D399', // emerald-400
          DEFAULT: '#10B981', // emerald-500
          dark: '#059669', // emerald-600
        },
        background: '#F8FAFC',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
