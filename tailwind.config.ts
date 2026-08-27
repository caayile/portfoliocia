import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#fff7fa",
          100: "#ffe9f2",
          200: "#ffd0e3",
          300: "#ffb0d0",
          400: "#ff86b5",
          500: "#ff5c9a",
          600: "#f43f84",
          700: "#d1266a",
        },
        cream: "#fff6f0",
        cocoa: "#5c3145",
        rose: "#c45c7a",
      },
      fontFamily: {
        display: ["var(--font-serif)", "Georgia", "serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        script: ["var(--font-script)", "cursive"],
        bubble: ["var(--font-bubble)", "sans-serif"],
        logo: ["var(--font-logo)", "cursive"],
        fat: ["var(--font-fat)", "var(--font-bubble)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        candy: "0 12px 30px rgba(244, 63, 132, 0.18)",
        puff: "0 8px 24px rgba(92, 49, 69, 0.08)",
      },
      borderRadius: {
        blob: "32px",
      },
    },
  },
  plugins: [],
};

export default config;
