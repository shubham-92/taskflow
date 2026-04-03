import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#f9fafb",
        ink: "#111827",
        primary: "#4f46e5",
        primarySoft: "#eef2ff",
        success: "#10b981",
        successSoft: "#d1fae5",
        warningSoft: "#fef3c7",
      },
      boxShadow: {
        panel: "0 1px 2px rgba(15, 23, 42, 0.08)",
        panelHover: "0 10px 30px rgba(79, 70, 229, 0.12)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
