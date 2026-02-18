/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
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
        sage: {
          50: '#f2f9f1',
          100: '#e1f2df',
          200: '#c5e5c1',
          300: '#9cd196',
          400: '#6fb568',
          500: '#4e9848',
          600: '#3c7c37',
          700: '#32632f',
          800: '#2a4f28',
          900: '#244223',
          950: '#102410',
        },
        midnight: '#0F172A',
        surface: '#1E293B',
        accent: '#FACC15',
      },
      fontFamily: {
        outfit: ["Outfit"],
      },
    },
  },
  plugins: [],
}
