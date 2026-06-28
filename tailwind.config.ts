import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        oxente: {
          green: "#1E3A29",
          sand: "#F4E7D0",
          caja: "#E58B1E",
          acerola: "#C93131",
          cacao: "#5D3A1A"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 80px rgba(229, 139, 30, 0.42)"
      }
    }
  },
  plugins: []
};

export default config;
