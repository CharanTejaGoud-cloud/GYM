/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#090909',
        surface: '#151515',
        surface2: '#1C1C1C',
        accent: '#FF6B2C',
        accentDark: '#E85A1E',
        muted: '#A1A1AA',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,107,44,0.25), 0 12px 40px rgba(255,107,44,0.15)',
      },
      backgroundImage: {
        'hero-overlay': 'linear-gradient(to right, rgba(9,9,9,0.92) 0%, rgba(9,9,9,0.65) 45%, rgba(9,9,9,0.25) 100%)',
        'hero-overlay-bottom': 'linear-gradient(to top, rgba(9,9,9,1) 0%, rgba(9,9,9,0.0) 35%)',
      },
    },
  },
  plugins: [],
};
