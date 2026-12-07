import type { Config } from "tailwindcss";

/**
 * Nova Decor brand tokens — from the Brand Application Manual
 * (Social Media Strategy & Guidelines v1.0, Visual identity).
 *
 * Colour balance: ~60% white / off-white · ~25% Deep Teal · ~10% pale teal ·
 * ~5% Soft Gold. Never place white text on Soft Gold or Warm Coral; avoid
 * Teal 300 text on white.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        teal: {
          50: "#EAF5F5", // Teal 50: tinted surfaces, cards
          100: "#D6ECEC",
          200: "#B6DCDC",
          300: "#8CC5C5",
          400: "#5AABAB",
          500: "#2E9192",
          600: "#117577", // Deep Teal: primary brand colour
          700: "#0F6567",
          800: "#0D5254",
          900: "#0B3F40", // Teal 900: headlines on light, dark sections
        },
        gold: "#D6A84F", // Soft Gold: badges, highlights, small details only
        coral: "#D97763", // Warm Coral: small calls to attention only
        sage: "#8FAE9E", // Sage Green: calm, natural balance
        charcoal: "#172A2A", // Deep Charcoal: body text on light surfaces
        offwhite: "#F5F8F7", // Off-white: page and canvas backgrounds
        // Semantic aliases used across components
        ink: "#172A2A",
        paper: "#F5F8F7",
        muted: "#4B5F5F", // secondary text, 6.5:1 on off-white
        line: "#D3E3E2", // hairlines and borders on light surfaces
        // Legacy names kept working, remapped to the brand palette
        cream: "#EAF5F5", // = Teal 50
        stone: "#DCE6E4", // light teal-grey borders
        accent: "#D6A84F", // = Soft Gold
        dark: "#0B3F40", // = Teal 900
        "teal-deep": "#0B3F40", // footer + menu panel (Teal 900)
        cyan: "#21BCEA", // logo "O" only
      },
      fontFamily: {
        display: ["var(--font-display)", "Montserrat", "Urbanist", "Arial", "sans-serif"],
        sans: ["var(--font-sans)", "DM Sans", "Urbanist", "Arial", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "Menlo", "monospace"],
      },
      maxWidth: {
        container: "1920px",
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
