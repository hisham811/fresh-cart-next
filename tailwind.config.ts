import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF7F11",
        secondary: "#ACBFA4",
        accent: "#E2E8CE",
        dark: "#262626",
      },
    },
  },
  plugins: [],
};
export default config;
