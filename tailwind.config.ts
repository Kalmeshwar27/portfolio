import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0D1119",
          surface: "#161C29",
          raised: "#1E2636",
          line: "#2A3346",
        },
        paper: {
          DEFAULT: "#EDEFF3",
          muted: "#8B93A7",
          dim: "#5C6478",
        },
        signal: {
          DEFAULT: "#5EEAD4",
          dim: "#2DD4BF",
          soft: "rgba(94, 234, 212, 0.12)",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-plex)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        prose: "42rem",
      },
      transitionTimingFunction: {
        pipeline: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
