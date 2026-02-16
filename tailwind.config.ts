import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FDFBF7",
          100: "#FAF7F2",
          200: "#F5F0E8",
          300: "#EBE4D9",
        },
        warm: {
          brown: "#4A3F35",
          brownLight: "#5C5248",
          muted: "#7A6F65",
          accent: "#B56576",
          accentHover: "#9E5565",
        },
      },
      fontFamily: {
        sans: ["Rubik", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
