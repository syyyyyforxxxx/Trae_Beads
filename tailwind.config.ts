import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#f8f2f5",
        card: "#ffffff",
        ink: "#2b2630",
        muted: "#7d7481",
        accent: "#7b6068",
        soft: "#efe3e8"
      }
    }
  },
  plugins: []
};

export default config;
