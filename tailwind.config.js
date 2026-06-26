/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        arctic: '#F1F6F4',
        forsythia: '#FFC801',
        nocturnal: '#114C5A',
        mint: '#D9E8E2',
        saffron: '#FF9932',
        noir: '#172836',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glow: '0 22px 80px rgba(255, 200, 1, 0.16)',
        card: '0 18px 60px rgba(0, 0, 0, 0.28)',
      },
    },
  },
  plugins: [],
};
