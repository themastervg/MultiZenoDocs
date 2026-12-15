import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080d18",
        panel: "#0e1626",
        line: "#1d2a40",
        muted: "#93a4bd",
        accent: "#8b9cff",
        cyan: "#64d8e8"
      },
      boxShadow: {
        glow: "0 0 80px rgba(107, 125, 255, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;