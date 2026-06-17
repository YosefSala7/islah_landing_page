import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        arabic: ["var(--font-arabic)", "serif"],
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      colors: {
        gold: {
          50: "#fdfaf0",
          100: "#faf2d3",
          200: "#f4e4a1",
          300: "#ecd066",
          400: "#e2bc3a",
          500: "#d4a017",
          600: "#b8820f",
          700: "#8f5f0e",
          800: "#704b12",
          900: "#5c3e14",
          950: "#341f08",
        },
        emerald: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
          950: "#022c22",
        },
        islam: {
          green: "#1a6b47",
          darkGreen: "#0d3d28",
          gold: "#c9a227",
          lightGold: "#e8c867",
          cream: "#f8f4e8",
          parchment: "#f0e8d0",
          dark: "#0a1f14",
          charcoal: "#1c2b22",
        },
      },
      backgroundImage: {
        "geometric-pattern": "url('/patterns/geometric.svg')",
        "arabesque": "url('/patterns/arabesque.svg')",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2.5s linear infinite",
        "pulse-gold": "pulseGold 3s ease-in-out infinite",
        "rotate-slow": "rotate 20s linear infinite",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "slide-in-right": "slideInRight 0.5s ease-out forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(201, 162, 39, 0.4)" },
          "50%": { boxShadow: "0 0 0 20px rgba(201, 162, 39, 0)" },
        },
        rotate: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(30px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
