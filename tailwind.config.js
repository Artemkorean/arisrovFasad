/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./composables/**/*.{js,ts}",
    "./plugins/**/*.{js,ts}",
    "./app.{js,ts,vue}",
    "./error.{js,ts,vue}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Bodoni Moda', 'serif'],  // основной шрифт для всего
        caveat: ['Caveat', 'cursive'] // для приветственной страницы
      }
    }
  },
  plugins: []
}