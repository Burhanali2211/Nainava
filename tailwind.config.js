/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cinzel"', '"Al Qalam"', '"Noto Naskh Arabic"', "Georgia", "serif"],
        editorial: ['"Cormorant Garamond"', '"Al Qalam"', '"Noto Naskh Arabic"', "Georgia", "serif"],
        arabic: ['"Al Qalam"', '"Noto Naskh Arabic"', "Georgia", "serif"],
        urdu: ['"Al Qalam"', '"Noto Naskh Arabic"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', '"Al Qalam"', '"Noto Naskh Arabic"', "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      colors: {
        canvas: "var(--canvas)",
        surface: "var(--surface)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        crimson: "var(--crimson)",
        gold: "var(--gold)",
        hairline: "var(--hairline)",
      },
    },
  },
  plugins: [],
};
