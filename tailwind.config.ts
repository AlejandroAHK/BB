import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#091323",
          900: "#111d31",
          800: "#1c2b42",
          700: "#34435a",
          500: "#65758b",
          300: "#a8b3c2",
          200: "#d8dee7",
          100: "#edf1f5",
          50: "#f7f9fb"
        },
        signal: {
          700: "#164caa",
          600: "#1e5fce",
          500: "#3377df",
          100: "#e9f1ff",
          50: "#f4f8ff"
        },
        mint: {
          700: "#17735c",
          100: "#dff5ed",
          50: "#f2fbf7"
        },
        amber: {
          700: "#a55308",
          100: "#fff0cf",
          50: "#fff9ec"
        }
      },
      boxShadow: {
        card: "0 1px 2px rgba(9, 19, 35, 0.04), 0 10px 28px rgba(9, 19, 35, 0.05)",
        lift: "0 16px 40px rgba(9, 19, 35, 0.10)"
      },
      fontFamily: {
        sans: ["Aptos", "Segoe UI", "Inter", "sans-serif"],
        mono: ["Cascadia Code", "SFMono-Regular", "Consolas", "monospace"]
      }
    },
  },
  plugins: [],
};

export default config;
