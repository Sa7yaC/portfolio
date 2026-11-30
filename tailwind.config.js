/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1A1C1E",
        accent: {
          DEFAULT: "#bababa",
          light: "#eeeeee",
          muted: "#737373",
          strong: "#525252",
          border: "#e5e5e5",
        },
        surface: {
          DEFAULT: "#fafafa",
          muted: "#f0f0f0",
        },
        highlight: {
          DEFAULT: "#ff0000",
          ink: "#b42318",
          hover: "#b42318",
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
