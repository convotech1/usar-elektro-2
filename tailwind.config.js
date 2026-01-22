/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#F28C3C',
          'orange-dark': '#E67A28',
          'orange-light': '#F5A862',
          black: '#1A1A1A',
        },
      },
    },
  },
  plugins: [],
};
