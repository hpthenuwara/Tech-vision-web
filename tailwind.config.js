/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff1eb",
          100: "#ffe1d1",
          200: "#ffc1a3",
          300: "#ff9a6b",
          400: "#ff7a3d",
          500: "#f4511e",
          600: "#dd3b0a",
          700: "#b52d06",
          800: "#8f2308",
          900: "#741f0c",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,24,40,.06), 0 1px 3px rgba(16,24,40,.10)",
      },
    },
  },
  plugins: [],
};
