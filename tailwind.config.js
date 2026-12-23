const color = (name) => `rgb(var(--${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ['"Archivo Variable"', 'system-ui', 'sans-serif'] },
      colors: Object.fromEntries(
        ['page', 'surface', 'ink', 'muted', 'line', 'accent', 'brand', 'highlight'].map((n) => [n, color(n)]),
      ),
    },
  },
  plugins: [],
}
