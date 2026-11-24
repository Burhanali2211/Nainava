/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // High-end Industrial Hardware Palette (Teenage Engineering / Dieter Rams vibe)
        canvas: {
          base: '#0B0C0E',      // Deep matte graphite
          surface: '#121417',   // Tactile chassis dark
          raised: '#1A1D23',    // Elevated modular block
          border: '#262A33',    // Precision machine edge
          borderLight: '#363B47'
        },
        accent: {
          orange: '#FF5C00',    // Signal Safety Orange (industrial tactile trigger)
          yellow: '#FFB800',    // Caution Yellow
          bone: '#F4F4F0',      // Off-white / Bone chassis
          muted: '#8E95A5'      // Muted technical slate
        }
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
