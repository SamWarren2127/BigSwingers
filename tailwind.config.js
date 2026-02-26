/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        forest: {
          50:  '#f0f7f4',
          100: '#d9ece4',
          200: '#b3d9c9',
          300: '#7ebfa7',
          400: '#4da082',
          500: '#2d6a4f',
          600: '#1a4731',
          700: '#163d2a',
          800: '#123222',
          900: '#0e2819',
        },
        sand: {
          300: '#e8d5b0',
          400: '#dcc090',
          500: '#c9a96e',
          600: '#b8924f',
          700: '#9a7a3d',
        },
        cream: '#f8f4ef',
        bark:  '#2c1810',
      },
    },
  },
  plugins: [],
}

