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
        ink: "#000000",
        paper: "#FFFFFF",
        warm: "#F7F7F5",
        mist: "#EEEEEC",
        line: "#D9D9D6",
        muted: "#666666",
        signal: "#C8FF27",
      },
      borderRadius: {
        card: "28px",
        panel: "34px",
      },
      boxShadow: {
        modal: "0 32px 100px rgba(0,0,0,0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
