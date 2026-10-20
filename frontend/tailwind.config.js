/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["DM Sans", "sans-serif"], display: ["Manrope", "sans-serif"] },
      colors: { ink: "#26352c", forest: "#3f7650", mist: "#f7f8f5" },
      boxShadow: { panel: "0 6px 20px rgba(48,72,50,.025)" },
    },
  },
  plugins: [],
};
