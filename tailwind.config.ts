import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Cool teal on cream: warm cream base, logo-derived teals for text,
        // accent and dark sections; logo cyan only for small highlight marks.
        ink: "#0F3B3D", // deep teal (main text, headings, filled buttons)
        paper: "#F5F3EE",
        cream: "#EDEAE1",
        white: "#FFFFFF",
        stone: "#D8D3C9",
        muted: "#4F6B6A", // teal-grey secondary text (AA on paper + cream)
        accent: "#11706F", // logo teal, a hair deeper so labels pass AA on cream
        "accent-deep": "#0D5A5C",
        dark: "#0C2B2C", // dark sections + footer: deep teal instead of black
        "dark-soft": "#123A3B",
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
