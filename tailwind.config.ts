import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        base: {
          900: "#0a0d12",
          800: "#0b0f14",
          700: "#111826",
          600: "#1a2232",
          500: "#222b3d",
          400: "#344055",
          300: "#47546c",
          200: "#aab4c6",
          100: "#e6e9f0"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 60px rgba(8, 12, 18, 0.45)",
        glow: "0 0 0 1px rgba(255, 255, 255, 0.08)"
      },
      backdropBlur: {
        xs: "2px"
      }
    }
  },
  plugins: []
};

export default config;
