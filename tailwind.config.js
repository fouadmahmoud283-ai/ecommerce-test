/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    'bg-gradient-to-r','from-purple-600','to-purple-800','text-white','rounded-full','shadow-lg'
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}