import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "cream-canvas": "#FDFBF7",
        "cream-card": "#F7F3E8",
        "cream-hover": "#EFE9D8",
        "butter-primary": "#D99B26",
        "butter-hover": "#B87D14",
        "butter-soft": "#F5E6C4",
        "butter-highlight": "#FDE68A",
        "espresso-bar": "#2C2621",
        "sand-border": "#E6DEC8",
        "ink-primary": "#2B2520",
        "ink-muted": "#6E655C",
        "status-answered": "#4D7C5B",
        "status-flagged": "#D95D39",
        "status-urgent": "#C83E3B",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
