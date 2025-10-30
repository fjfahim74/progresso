const defaultTheme = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#0D2F57',
        'brand-secondary': '#2A7294',
        'brand-accent-start': '#A6BCF9',
        'brand-accent-end': '#D0F0C0',
        'brand-text-light': '#FFFFFF',
        'brand-text-dark': '#000000',
        'brand-text-alt': '#1B244F',
        'brand-text-subtle': '#2E1515',
        'brand-input-bg': 'rgba(255, 255, 255, 0.5)',
      },
      fontFamily: {
        roboto: ['"Roboto"', ...defaultTheme.fontFamily.sans],
        righteous: ['"Righteous"', ...defaultTheme.fontFamily.sans],
        rubik: ['"Rubik"', ...defaultTheme.fontFamily.sans],
      },
      letterSpacing: {
        'widest-plus': '0.05em',
      }
    },
  },
  plugins: [],
};
