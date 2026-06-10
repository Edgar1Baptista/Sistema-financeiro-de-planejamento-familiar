/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#1D9E75',
          light: '#E1F5EE',
          dark: '#085041',
        }
      }
    }
  },
  plugins: []
}
