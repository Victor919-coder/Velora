"use client";

import * as React from "react";

export const THEMES = [
  { id: "rose-glow", label: "Rose Glow", scheme: "light" },
  { id: "midnight-orchid", label: "Midnight Orchid", scheme: "dark" },
  { id: "sunset", label: "Sunset", scheme: "light" },
  { id: "aurora", label: "Aurora", scheme: "light" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
}

const ThemeContext = React.createContext<ThemeContextValue>({
  theme: "rose-glow",
  setTheme: () => undefined,
});

const STORAGE_KEY = "velora-theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<ThemeId>("rose-glow");

  React.useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as ThemeId | null;
    if (stored && THEMES.some((t) => t.id === stored)) {
      setThemeState(stored);
    }
  }, []);

  const setTheme = React.useCallback((next: ThemeId) => {
    setThemeState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.dataset.theme = next;
  }, []);

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const value = React.useMemo(() => ({ theme, setTheme }), [theme, setTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return React.useContext(ThemeContext);
}