/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Gen Z Playful Palette: Lavender, Soft Pink, Off-White, Dark Accents & Pops
        lavender: {
          50: '#FAF5FF',
          100: '#F3E8FF',
          200: '#E9D5FF',
          300: '#DDD6FE',
          400: '#C4B5FD',
          500: '#A78BFA',
          600: '#8B5CF6',
          700: '#7C3AED',
          800: '#6D28D9',
          900: '#5B21B6',
        },
        blush: {
          50: '#FDF2F8',
          100: '#FCE7F3',
          200: '#FBCFE8',
          300: '#F9A8D4',
          400: '#F472B6',
          500: '#EC4899',
          600: '#DB2777',
        },
        canvas: {
          bg: '#FAF9F6',
          card: '#FFFFFF',
          dark: '#111019',
          cardDark: '#191724',
          subtleDark: '#232035',
          borderDark: '#2E2B42',
        },
        comic: {
          primary: '#A78BFA',
          secondary: '#F472B6',
          accent: '#38BDF8',
          mint: '#34D399',
          lemon: '#FBBF24',
          bg: '#FAF9F6',
          dark: '#111019',
          panel: '#FFFFFF',
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        comic: ['"Plus Jakarta Sans"', 'sans-serif'],
        speech: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        playful: '4px 4px 0px 0px #111019',
        'playful-lg': '6px 6px 0px 0px #111019',
        'playful-xl': '8px 8px 0px 0px #111019',
        'playful-pink': '4px 4px 0px 0px #F472B6',
        'playful-purple': '4px 4px 0px 0px #8B5CF6',
        'playful-dark': '4px 4px 0px 0px rgba(255, 255, 255, 0.85)',
        comic: '4px 4px 0px 0px #111019',
        'comic-lg': '6px 6px 0px 0px #111019',
        'comic-xl': '8px 8px 0px 0px #111019',
        glow: '0 0 25px rgba(167, 139, 250, 0.35)',
        'glow-pink': '0 0 25px rgba(244, 114, 182, 0.35)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
        comic: '16px',
        'comic-lg': '24px',
      },
      keyframes: {
        'pop-in': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-8px) rotate(1deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(-1deg)' },
          '50%': { transform: 'translateY(-12px) rotate(1.5deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
      },
      animation: {
        'pop-in': 'pop-in 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        float: 'float 3.5s ease-in-out infinite',
        'float-slow': 'float-slow 5s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.5s ease-in-out infinite',
        wiggle: 'wiggle 1.5s ease-in-out infinite',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
  ],
};
