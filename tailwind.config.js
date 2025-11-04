/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#0A0A0B",
          silver: "#C0C0C0",
          platinum: "#E5E4E2",
        },
      },
      backgroundImage: {
        'hero-texture': 'radial-gradient(1200px 600px at 50% 20%, rgba(255,255,255,0.12), rgba(192,192,192,0.06) 40%, transparent 70%)',
      },
      fontFamily: {
        sans: ["var(--font-montserrat)"],
      },
      boxShadow: {
        'silver-glow': '0 0 0 1px rgba(255,255,255,0.06), 0 10px 40px rgba(192,192,192,0.08)'
      }
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
