/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '375px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        'zublo-bg': '#F3EFE7',
        'zublo-navy': '#0F1A2A',
        'zublo-beige': '#D9C1A5',
      },
    },
  },
  plugins: [],
}

