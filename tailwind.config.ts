import type { Config } from "tailwindcss";
import colors from "tailwindcss/colors";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Durga Puja palette (token names kept so every component re-themes automatically)
        ink: "#1c0508",      // deep maroon-black
        lime: "#f2a922",     // marigold-gold accent
        mint: "#fde9d3",     // alpana cream
        soft: "#f9e6d0",
        neutral: colors.stone,
        snow: "#fdf3e6",     // ivory (like the white of a lal-par saree)
        night: "#2b0a0f",    // maroon night
        sindoor: "#b3202c",  // lal-par red
        alta: "#d4202c",     // alta / vermilion
        terracotta: "#a8512f",
      },
      fontFamily: {
        sans: ["var(--font-dm)", "system-ui", "sans-serif"],
        display: ["var(--font-serif)", "var(--font-bn)", "Georgia", "serif"],
        script: ["var(--font-script)", "var(--font-bn)", "Georgia", "serif"],
        bn: ["var(--font-bn)", "var(--font-dm)", "system-ui", "sans-serif"],
      },
      maxWidth: { page: "1360px" },
    },
  },
  plugins: [],
};
export default config;
