/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0d0d0d",
        surface: "#161616",
        card: "#1c1c1c",
        border: "#2a2a2a",
        foreground: "#f5f5f5",
        muted: "#8a8a8a",
        primary: "#f26418",
        "primary-hover": "#d9550f",
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
