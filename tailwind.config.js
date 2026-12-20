/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/*.{js,ts,jsx,tsx}",
    "./src/component/*.{js,ts,jsx,tsx}",
    "./src/data/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: 'rgb(var(--accent) / <alpha-value>)',
        accentContrast: 'var(--accent-contrast)',
      },
    },
  },
  plugins: [],
}
