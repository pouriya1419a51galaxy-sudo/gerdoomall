/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: { light: '#FBF6EC', DEFAULT: '#F5EDD6', dark: '#EDE3CC' },
        brown: { light: '#A0522D', DEFAULT: '#6B4226', dark: '#3D2B1F' },
        green: { light: '#7A8C50', DEFAULT: '#5C6B3A', dark: '#46522C' },
        gold: { light: '#E8B84B', DEFAULT: '#C8943A', dark: '#A87623' },
      },
      fontFamily: {
        vazir: ['var(--font-vazir)', 'sans-serif'],
        sahel: ['var(--font-sahel)', 'sans-serif'],
        iransans: ['var(--font-iransans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
