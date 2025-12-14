/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sweet: {
          pink: '#FFB6C1',
          purple: '#DDA0DD',
          blue: '#B0E0E6',
          cream: '#FFF8DC',
        }
      }
    },
  },
  plugins: [],
}
