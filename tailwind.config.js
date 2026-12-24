/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: "#09090b",
        surface: "#111114",
        card: "#17171c",
        border: "#23232a",
        "border-strong": "#32323c",
        foreground: "#f4f3ef",
        muted: "#a3a3ad",
        subtle: "#84848f",
        primary: "#d6a86e",
        "primary-hover": "#e4bc88",
        "primary-ink": "#09090b",
        accent: "#b59672",
        violet: "#c29b70",
        silver: "#d4d4dc",
        amber: "#d99b66",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: {
        prose: "68ch",
      },
    },
  },
  plugins: [],
}
