import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F172A",
        muted: "#64748B",
        brand: "#16794B",
        "brand-light": "#E8F5EE",
        "brand-dark": "#0F5A38",
        canvas: "#F8FAFC",
        surface: "#FFFFFF",
        border: "#E2E8F0",
        accent: "#22C55E",
      },
      boxShadow: {
        soft: "0 4px 24px rgba(15, 23, 42, 0.06)",
        card: "0 8px 32px rgba(15, 23, 42, 0.08)",
        elevated: "0 20px 50px rgba(15, 23, 42, 0.12)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
