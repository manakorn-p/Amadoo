import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        mint: {
          50: "#f2fbf5",
          100: "#def5e7",
          200: "#bdebd0",
          600: "#2f8d62",
          700: "#24704f"
        },
        skysoft: {
          50: "#f2f9fb",
          100: "#dff0f6",
          200: "#b9dfec"
        },
        cream: "#fff8ea",
        ink: "#25312c"
      },
      boxShadow: {
        soft: "0 14px 40px rgba(47, 141, 98, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
