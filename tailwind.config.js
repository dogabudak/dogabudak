/* eslint-disable no-undef */
const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,css,scss}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#05060d',
          900: '#0a0c17',
          800: '#111425',
          700: '#1a1e30',
        },
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        display: ['"Space Grotesk"', 'Inter', ...defaultTheme.fontFamily.sans],
      },
      keyframes: {
        typing: {
          '0%, 100%': {width: '0%'},
          '30%, 70%': {width: '100%'},
        },
        blink: {
          '0%': {opacity: 0},
        },
        'rotate-loader': {
          '0%': {transform: 'rotate(0deg)', strokeDashoffset: '360%'},
          '100%': {transform: 'rotate(360deg)', strokeDashoffset: '-360%'},
        },
        float: {
          '0%, 100%': {transform: 'translateY(0)'},
          '50%': {transform: 'translateY(6px)'},
        },
        glow: {
          '0%, 100%': {opacity: 0.45},
          '50%': {opacity: 0.8},
        },
      },
      animation: {
        float: 'float 2.4s ease-in-out infinite',
        glow: 'glow 6s ease-in-out infinite',
      },
      screens: {
        touch: {raw: 'only screen and (pointer: coarse)'},
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
};
