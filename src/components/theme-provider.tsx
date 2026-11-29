"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export const THEMES = ["rose-glow", "midnight-orchid", "sunset", "aurora"] as const;
export type Theme = (typeof THEMES)[number];
export type ThemePreference = Theme | "system";

const STORAGE_KEY = "velora-theme";
const DARK_THEMES: Theme[] = ["midnight-orchid", "aurora"];

interface ThemeContextValue {
  preference: ThemePreference;
  resolvedTheme: Theme;
  isDark: boolean;
  setPreference: (p: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function systemTheme(): Theme {
  if (typeof window === "undefined") return "rose-glow";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "midnight-orchid"
    : "rose-glow";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = DARK_THEMES.includes(theme) ? "dark" : "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>("system");
  const [resolvedTheme, setResolvedTheme] = useState<Theme>("rose-glow");

  // Resolve the effective theme whenever preference changes.
  useEffect(() => {
    const resolved = preference === "system" ? systemTheme() : preference;
    setResolvedTheme(resolved);
    applyTheme(resolved);
  }, [preference]);

  // Load persisted preference on mount.
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "system" || THEMES.includes(stored as Theme)) {
      setPreferenceState(stored as ThemePreference);
    }
  }, []);

  // Follow the OS only while in "system" mode.
  useEffect(() => {
    if (preference !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      const resolved = systemTheme();
      setResolvedTheme(resolved);
      applyTheme(resolved);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [preference]);

  const setPreference = useCallback((p: ThemePreference) => {
    setPreferenceState(p);
    window.localStorage.setItem(STORAGE_KEY, p);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      preference,
      resolvedTheme,
      isDark: DARK_THEMES.includes(resolvedTheme),
      setPreference,
    }),
    [preference, resolvedTheme, setPreference],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within <ThemeProvider>");
  return ctx;
}