/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090b", // Deep dark background
        card: "#18181b",
        primary: "#10b981", // Neon emerald green
        secondary: "#3b82f6", // Neon blue
        accent: "#8b5cf6", // Neon purple
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
