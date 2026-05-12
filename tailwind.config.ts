import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-syne)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
        display: ["var(--font-syne)", "sans-serif"],
      },
      colors: {
        background: "#080810",
        surface: "#0f0f1a",
        "surface-2": "#16162a",
        border: "#1e1e3a",
        "border-bright": "#2a2a4a",
        accent: "#4f6ef7",
        "accent-dim": "#3352d4",
        "accent-glow": "rgba(79,110,247,0.15)",
        green: "#22c55e",
        "green-dim": "rgba(34,197,94,0.1)",
        muted: "#6b6b8a",
        subtle: "#3d3d5c",
        foreground: "#e8e8f0",
        "foreground-dim": "#9898b8",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(79,110,247,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(79,110,247,0.04) 1px, transparent 1px)",
        "dot-pattern":
          "radial-gradient(circle, rgba(79,110,247,0.15) 1px, transparent 1px)",
        "hero-glow":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(79,110,247,0.12), transparent)",
        "card-glow":
          "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(79,110,247,0.08), transparent)",
      },
      backgroundSize: {
        "grid-size": "48px 48px",
        "dot-size": "24px 24px",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.4s ease forwards",
        pulse: "pulse 3s cubic-bezier(0.4,0,0.6,1) infinite",
        "spin-slow": "spin 8s linear infinite",
        "flow-right": "flowRight 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        flowRight: {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(6px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
