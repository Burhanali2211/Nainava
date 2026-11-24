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
        brand: {
          dark: '#070A0F',
          surface: '#0D131F',
          card: '#141D2E',
          border: '#1F2E47',
          accent: '#00F0FF', // Cyan / Neon blue
          amber: '#F59E0B',  // Hardware / Alert amber
          emerald: '#10B981',// Connected green
          crimson: '#EF4444' // Laser red
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
