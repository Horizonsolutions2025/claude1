/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F9F2E2',
        'near-black': '#0A0B0B',
        teal: '#003030',
        grey: '#666666',
      },
      fontFamily: {
        'nitti': ['Nitti Grotesk', 'Archivo', 'system-ui', 'sans-serif'],
        'adelle': ['Adelle Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
