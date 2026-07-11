import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#08080C",
          900: "#0D0D13",
          800: "#13131C",
          700: "#1B1B27",
          600: "#262635",
        },
        border: {
          DEFAULT: "#22222F",
          muted: "#1A1A24",
        },
        ink: {
          100: "#F1F1F5",
          300: "#C6C6D3",
          500: "#8E8EA3",
          600: "#6C6C80",
        },
        accent: {
          indigo: "#6C6CF5",
          purple: "#9A6CF7",
          violet: "#7C5CFC",
        },
        signal: {
          green: "#3FD68C",
          amber: "#F5B85C",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgba(8,8,12,1)), radial-gradient(ellipse 80% 50% at 50% -20%, rgba(124,92,252,0.25), transparent)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(124,92,252,0.15), 0 8px 40px -12px rgba(124,92,252,0.35)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        blink: "blink 1.1s steps(1) infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
