/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        milik: {
          DEFAULT: "#0B3B2E",
          dark: "#0A3127",
          accent: "#18A06F",
          orange: "#FF8C00",
          light: "#b9d3c7",
          bg: "#F6F8F7",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 45px -20px rgba(15, 23, 42, 0.18)",
        card: "0 8px 24px -8px rgba(15, 23, 42, 0.12)",
        "card-hover": "0 24px 48px -16px rgba(11, 59, 46, 0.24)",
      },
      backgroundImage: {
        "orb-green": "radial-gradient(circle, rgba(24, 160, 111, 0.18) 0%, rgba(24, 160, 111, 0) 72%)",
        "orb-orange": "radial-gradient(circle, rgba(255, 140, 0, 0.16) 0%, rgba(255, 140, 0, 0) 72%)",
      },
    },
  },
  plugins: [],
};
