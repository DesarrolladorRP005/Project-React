/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        nintendo: {
          // Brand colors
          red: "#e60012",
          darkred: "#ff000a",

          // Greys
          light: "#e5e5e5",
          muted: "#d6d5d5",
          border: "#cacaca",
          border2: "#e0e0e0",
          divider: "#d9d9d9",
          surface: "#f3f3f3",

          // Text colors
          text: "#2d2d2d",
          textDark: "#333333",
          textMuted: "#666666",
          textSecondary: "#555555",

          // Action / buttons
          action: "#cf0000",
          actionText: "#dd2c2c",
          actionHover: "#c50010",

          // Dark surfaces
          dark: "#313131",
        },
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      keyframes: {
        jelly: {
          "0%, 100%": { transform: "scale(1)" },
          "25%": { transform: "scale(1.1)" },
          "50%": { transform: "scale(0.95)" },
          "75%": { transform: "scale(1.05)" },
        },

        jellyX: {
          "0%, 100%": { transform: "scale(1, 1)" },
          "25%": { transform: "scale(1.15, 0.9)" },
          "50%": { transform: "scale(0.9, 1.05)" },
          "75%": { transform: "scale(1.05, 0.95)" },
        },
      },
      animation: {
        jelly: "jelly 0.6s ease-in-out",
        jellyX: "jellyX 0.5s ease-in-out",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["light", "dark"],
  },
};
