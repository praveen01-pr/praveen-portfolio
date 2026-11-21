/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#0a0b0d",
        card: "#121417",
        "card-hover": "#181a1f",
        border: "#20232a",
        "border-glow": "#2e3440",
        lime: {
          accent: "#ccff00",
          glow: "rgba(204, 255, 0, 0.15)",
          hover: "#bceb00",
          muted: "#94b800",
        },
        offwhite: {
          50: "#fafafa",
          100: "#f4f4f5",
          200: "#e4e4e7",
          300: "#d4d4d8",
          400: "#a1a1aa",
          500: "#71717a",
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      boxShadow: {
        "neon": "0 0 25px -5px rgba(204, 255, 0, 0.25)",
        "neon-sm": "0 0 10px -2px rgba(204, 255, 0, 0.2)",
        "card": "0 8px 30px rgba(0, 0, 0, 0.4)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      }
    },
  },
  plugins: [],
}
