import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        navy: {
          900: "#0a1628",
          800: "#0f1f38",
          700: "#152a48",
          600: "#1b3558",
        },
        teal: {
          DEFAULT: "#00d2ff",
          dark: "#00a8cc",
          light: "#33dfff",
        },
        surface: "var(--surface)",
        "surface-light": "var(--surface-light)",
        border: "var(--border-color)",
        accent: "var(--accent)",
        "accent-muted": "var(--accent-muted)",
      },
    },
  },
  plugins: [],
};
export default config;
