/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx,css}",
    "./src/**/*.css",
  ],
  safelist: [
    'bg-gray-900',
    'text-white',
    'w-64',
    'flex',
    'flex-col',
    'h-screen',
    'border-border',
    'outline-ring/50'
  ],
  theme: { extend: {} },
  plugins: [],
}
