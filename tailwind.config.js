/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        comic: {
          primary: '#FFD400',
          secondary: '#FF4D4D',
          accent: '#4D9FFF',
          bg: '#FFF9F2',
          dark: '#1A1A1A',
          panel: '#FFFFFF',
        },
      },
      fontFamily: {
        comic: ['"Bangers"', 'cursive'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        speech: ['"Comic Neue"', 'cursive'],
      },
      boxShadow: {
        comic: '4px 4px 0px 0px #1A1A1A',
        'comic-lg': '8px 8px 0px 0px #1A1A1A',
        'comic-xl': '12px 12px 0px 0px #1A1A1A',
        'comic-glow': '0 0 20px rgba(255, 212, 0, 0.4)',
        'comic-red': '6px 6px 0px 0px #FF4D4D',
        'comic-blue': '6px 6px 0px 0px #4D9FFF',
      },
      borderRadius: {
        comic: '12px',
        'comic-lg': '20px',
      },
      backgroundImage: {
        halftone: 'radial-gradient(circle, #1A1A1A 1px, transparent 1px)',
        paper: "url('/img/paper-texture.png')",
      },
      backgroundSize: {
        halftone: '12px 12px',
      },
      keyframes: {
        'pop-in': {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '70%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'comic-bounce': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(1deg)' },
        },
        shake: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-2deg)' },
          '75%': { transform: 'rotate(2deg)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 5px rgba(255, 212, 0, 0.4)' },
          '50%': { boxShadow: '0 0 25px rgba(255, 212, 0, 0.8)' },
        },
      },
      animation: {
        'pop-in': 'pop-in 0.5s ease-out',
        'comic-bounce': 'comic-bounce 2s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
        shake: 'shake 0.3s ease-in-out',
        'slide-up': 'slide-up 0.6s ease-out',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
  ],
};
