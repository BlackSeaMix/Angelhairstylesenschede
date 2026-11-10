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
        primary: "#C9A34E", // Halo gold
        secondary: "#A9C6E3", // Seraph sky
        tertiary: "#EED6CF", // Cherub blush
        cream: "#FCF9F3", // Cloud white (background)
        ink: "#2D3452", // Twilight ink (text / dark)
      },
    },
  },
  plugins: [],
} satisfies Config;
