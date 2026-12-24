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
        paper:        "var(--paper)",
        "paper-deep": "var(--paper-deep)",
        card:         "var(--card)",
        line:         "var(--line)",
        "line-soft":  "var(--line-soft)",
        ink:          "var(--ink)",
        "ink-bright": "var(--ink-bright)",
        soft:         "var(--soft)",
        faint:        "var(--faint)",
        rose:         "var(--rose)",
        "rose-soft":  "var(--rose-soft)",
        leaf:         "var(--leaf)",
        gold:         "var(--gold)",
      },
      fontFamily: {
        serif:   ['"Gowun Batang"', "serif"],
        display: ['"Cormorant Garamond"', "serif"],
        sans:    ['"IBM Plex Sans KR"', '"Noto Sans KR"', "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
