import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#f8e7b8",
        cream: "#f8f7a8",
        brandYellow: "#f8b7e8",
        ink: "#2B2640",
        haloPeach: "#f8d7c8",
        haloPink: "#f8c7d8",
      },
    },
  },
  plugins: [],
} satisfies Config;
