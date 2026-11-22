import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#24231F",
        paper: "#F5F3EE",
        cream: "#EDEAE1",
        white: "#FFFFFF",
        stone: "#D8D3C9",
        muted: "#77736B",
        accent: "#A58B6A",
        "accent-deep": "#8A7254",
        dark: "#191916",
        "dark-soft": "#22221E",
        // Brand palette from the Nova Decor logo (used in the navbar)
        teal: "#137779",
        "teal-deep": "#0C2B2C",
        cyan: "#21BCEA",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "Arial", "sans-serif"],
      },
      maxWidth: {
        container: "1440px",
      },
      letterSpacing: {
        label: "0.18em",
        wide2: "0.26em",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
