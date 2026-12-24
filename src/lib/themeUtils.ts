import { type Theme, type ThemeId, DEFAULT_THEME } from "./themes";

const STORAGE_KEY = "wedding-theme";

export function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  Object.entries(theme.vars).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
  try {
    localStorage.setItem(STORAGE_KEY, theme.id);
  } catch {
    // ignore
  }
}

export function getStoredTheme(): ThemeId | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return stored as ThemeId;
  } catch {
    // ignore
  }
  return null;
}

export function getInitialThemeId(): ThemeId {
  return getStoredTheme() ?? DEFAULT_THEME;
}
