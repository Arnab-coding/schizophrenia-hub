import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: {
      forest: "#253C35", sage: "#71816A", terracotta: "#C77D59",
      sand: "#E8C9A9", paper: "#F2EBDD", ink: "#353A43", muted: "#77766E",
      line: "#DCD5C8", pale: "#E8E4D9"
    },
    fontFamily: { serif: ["Georgia", "Times New Roman", "serif"], sans: ["Arial", "Helvetica", "sans-serif"] },
    boxShadow: { soft: "0 12px 40px rgba(37,60,53,.08)" }
  }},
  plugins: []
};
export default config;
