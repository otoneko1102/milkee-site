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
        coffee: {
          dark: '#3e2723',
          DEFAULT: '#5d4037',
          light: '#8d6e63',
        },
        milk: {
          DEFAULT: '#fdfbf7',
          cream: '#efebe9',
          dark: '#d7ccc8',
        },
      },
    },
  },
  plugins: [],
};
export default config;
