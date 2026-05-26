import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./sanity/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1rem", screens: { "2xl": "1180px" } },
    extend: {
      colors: {
        azure: { 50: "#eff8ff", 100: "#dcefff", 200: "#b9e0ff", 300: "#83caff", 400: "#45a9ff", 500: "#128cff", 600: "#0070e8", 700: "#0059bb", 800: "#074d99", 900: "#0b417c" },
        ink: "#050608", cloud: "#f6f8fb", line: "#e6eaf0"
      },
      boxShadow: { soft: "0 18px 60px rgba(5, 6, 8, 0.09)", glow: "0 22px 80px rgba(18, 140, 255, 0.22)" },
      fontFamily: { sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"] }
    }
  },
  plugins: [forms, typography]
};
export default config;
