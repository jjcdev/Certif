/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy:  '#0f2b5b',
        royal: '#1e4a94',
        azure: '#2f6fd0',
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        serif:   ['"Cormorant Garamond"', 'serif'],
        script:  ['"Great Vibes"', 'cursive'],
        sans:    ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}