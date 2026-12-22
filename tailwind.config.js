/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0b0d0c",
        surface: "#111412",
        card: "#161a17",
        border: "#232925",
        "border-strong": "#323b35",
        foreground: "#edf0ec",
        muted: "#959f97",
        subtle: "#7e8880",
        primary: "#86ab76",
        "primary-hover": "#98bc88",
        "primary-ink": "#0b0d0c",
        amber: "#c9a86a",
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
