export type ThemeId = "warm-paper" | "dark-romantic" | "editorial" | "botanical";

export interface Theme {
  id: ThemeId;
  name: string;
  emoji: string;
  vars: Record<string, string>;
}

export const themes: Theme[] = [
  {
    id: "warm-paper",
    name: "웜 페이퍼",
    emoji: "🌸",
    vars: {
      "--paper":      "#faf7f1",
      "--paper-deep": "#f1ece2",
      "--card":       "#ffffff",
      "--line":       "#e7e0d2",
      "--line-soft":  "#efe9dc",
      "--ink":        "#433e35",
      "--ink-bright": "#2b2720",
      "--soft":       "#8a8172",
      "--faint":      "#a89f8e",
      "--rose":       "#bd5d7c",
      "--rose-soft":  "#e7c3cf",
      "--leaf":       "#5a7a5e",
      "--gold":       "#b08d4f",
    },
  },
  {
    id: "dark-romantic",
    name: "다크 로맨틱",
    emoji: "🖤",
    vars: {
      "--paper":      "#1C1C1E",
      "--paper-deep": "#141416",
      "--card":       "#242426",
      "--line":       "rgba(232,196,184,0.18)",
      "--line-soft":  "rgba(232,196,184,0.10)",
      "--ink":        "#F5EDE8",
      "--ink-bright": "#FFFFFF",
      "--soft":       "#A09A98",
      "--faint":      "#7A7470",
      "--rose":       "#E8C4B8",
      "--rose-soft":  "#C9A09A",
      "--leaf":       "#8BAF8A",
      "--gold":       "#D4B896",
    },
  },
  {
    id: "editorial",
    name: "모던 에디토리얼",
    emoji: "🤍",
    vars: {
      "--paper":      "#FAFAFA",
      "--paper-deep": "#F3F3F3",
      "--card":       "#FFFFFF",
      "--line":       "#E0E0E0",
      "--line-soft":  "#EBEBEB",
      "--ink":        "#1A1A1A",
      "--ink-bright": "#000000",
      "--soft":       "#888888",
      "--faint":      "#AAAAAA",
      "--rose":       "#C4A0A0",
      "--rose-soft":  "#E8D0D0",
      "--leaf":       "#8A9E8A",
      "--gold":       "#B8A080",
    },
  },
  {
    id: "botanical",
    name: "보태니컬",
    emoji: "🌿",
    vars: {
      "--paper":      "#F5F3EE",
      "--paper-deep": "#EDE9E0",
      "--card":       "#FDFCF9",
      "--line":       "#D4C9B8",
      "--line-soft":  "#E0D8CC",
      "--ink":        "#2C2416",
      "--ink-bright": "#1A1408",
      "--soft":       "#7A6E5A",
      "--faint":      "#9A8E7A",
      "--rose":       "#C17A6A",
      "--rose-soft":  "#E8C4B4",
      "--leaf":       "#7C9070",
      "--gold":       "#A89060",
    },
  },
];

export const DEFAULT_THEME: ThemeId = "warm-paper";
