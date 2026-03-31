/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FAF9F6',
        surface: '#FFFFFF',
        surfaceHover: '#F1EEDB',
        primary: '#E63946',
        primaryHover: '#D62828',
        secondary: '#386641',
        textMain: '#212529',
        textMuted: '#6C757D',
        slate: '#E9ECEF'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        drama: ['Playfair Display', 'serif'],
        mono: ['JetBrains Mono', 'monospace']
      }
    },
  },
  plugins: [],
}
