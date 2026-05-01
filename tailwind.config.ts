import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Cormorant Garamond", "Georgia", "serif"],
      },
      colors: {
        // Era palettes
        hampi: {
          primary: "#8B2E1F",
          accent: "#D4A437",
          paper: "#F5E9CF",
        },
        taj: {
          primary: "#2C3E78",
          accent: "#D4A437",
          paper: "#F8F4EA",
        },
        khajuraho: {
          primary: "#7B3F1A",
          accent: "#D4A437",
          paper: "#F4E5C8",
        },
        ink: {
          50: "#F8F5EE",
          100: "#EFE8D7",
          900: "#1A1A1A",
        },
      },
      animation: {
        "ink-drop": "ink-drop 2s ease-out forwards",
        "fade-in": "fade-in 0.4s ease-out forwards",
      },
      keyframes: {
        "ink-drop": {
          "0%": { transform: "scale(0)", opacity: "1" },
          "100%": { transform: "scale(20)", opacity: "0" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
