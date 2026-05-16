/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'spa-green': '#5B6246',
        'spa-beige': '#D9C5B2',
      },
    },
  },
  plugins: [],
}
