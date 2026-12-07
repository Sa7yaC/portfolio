/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "rgb(var(--rgb-bg) / <alpha-value>)",
        card: "rgb(var(--rgb-card) / <alpha-value>)",
        primary: "rgb(var(--rgb-primary) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--rgb-accent) / <alpha-value>)",
          light: "rgb(var(--rgb-accent-light) / <alpha-value>)",
          muted: "rgb(var(--rgb-accent-muted) / <alpha-value>)",
          strong: "rgb(var(--rgb-accent-strong) / <alpha-value>)",
          border: "rgb(var(--rgb-accent-border) / <alpha-value>)",
        },
        surface: {
          DEFAULT: "rgb(var(--rgb-surface) / <alpha-value>)",
          muted: "rgb(var(--rgb-surface-muted) / <alpha-value>)",
        },
        highlight: {
          DEFAULT: "rgb(var(--rgb-highlight) / <alpha-value>)",
          ink: "rgb(var(--rgb-highlight-ink) / <alpha-value>)",
          hover: "rgb(var(--rgb-highlight-ink) / <alpha-value>)",
          soft: "rgba(255, 0, 0, 0.06)",
          subtle: "rgba(255, 0, 0, 0.12)",
        },
      },
      fontFamily: {
        body: ["'Instrument Sans'", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Roboto", "Helvetica", "Arial", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        base: ["16px", "1.6"],
      },
      maxWidth: {
        content: "680px",
      },
    },
  },
  plugins: [],
};
