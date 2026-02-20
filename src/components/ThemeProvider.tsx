import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
} from "react";

import type {
  ThemeContextValue,
  ThemeMode,
  ThemeConfig,
  ThemeProviderProps,
} from "../types";

import {
  defaultLightColors,
  defaultDarkColors,
  defaultRadius,
  defaultFonts,
  presetThemes,
  buildCSSVariables,
  injectStyles,
  mergeColors,
} from "../utils/themes";

// ─────────────────────────────────────────────
//  Context
// ─────────────────────────────────────────────

const ThemeContext = createContext<ThemeContextValue | null>(null);

// ─────────────────────────────────────────────
//  Provider
// ─────────────────────────────────────────────

export function ThemeProvider({
  children,
  defaultMode = "system",
  defaultTheme,
  storageKey = "rtf-theme",
  themes: initialThemes = [],
  darkClass = "dark",
  targetElement = ":root",
  disablePersistence = false,
}: ThemeProviderProps) {
  // ── Registered themes (presets + user-provided) ──
  const [themes, setThemes] = useState<Record<string, ThemeConfig>>(() => {
    const all: Record<string, ThemeConfig> = { ...presetThemes };
    initialThemes.forEach((t) => (all[t.name] = t));
    return all;
  });

  // ── Persist / restore from localStorage ──
  const getStored = <T,>(key: string, fallback: T): T => {
    if (disablePersistence || typeof window === "undefined") return fallback;
    try {
      const val = localStorage.getItem(`${storageKey}-${key}`);
      return val !== null ? (JSON.parse(val) as T) : fallback;
    } catch {
      return fallback;
    }
  };

  const setStored = (key: string, value: unknown) => {
    if (disablePersistence || typeof window === "undefined") return;
    try {
      localStorage.setItem(`${storageKey}-${key}`, JSON.stringify(value));
    } catch {}
  };

  const [mode, setModeState] = useState<ThemeMode>(() =>
    getStored("mode", defaultMode)
  );

  const [activeTheme, setActiveTheme] = useState<string | null>(() =>
    getStored("activeTheme", defaultTheme ?? null)
  );

  // ── Detect system preference ──
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // ── Resolved theme: light or dark ──
  const theme = useMemo<"light" | "dark">(() => {
    if (mode === "system") return systemPrefersDark ? "dark" : "light";
    return mode;
  }, [mode, systemPrefersDark]);

  // ── Apply CSS variables whenever theme/activeTheme changes ──
  const prevStyles = useRef<string>("");

  useEffect(() => {
    if (typeof document === "undefined") return;

    const isDark = theme === "dark";
    const customTheme = activeTheme ? themes[activeTheme] : null;

    // Merge default colors with custom theme overrides
    const lightColors = mergeColors(
      defaultLightColors,
      customTheme?.colors?.light ?? {}
    );
    const darkColors = mergeColors(
      defaultDarkColors,
      customTheme?.colors?.dark ?? {}
    );

    const activeColors = isDark ? darkColors : lightColors;
    const radius = { ...defaultRadius, ...(customTheme?.radius ?? {}) };
    const fonts = { ...defaultFonts, ...(customTheme?.fonts ?? {}) };

    const cssVars = buildCSSVariables(activeColors, radius, fonts);

    if (cssVars !== prevStyles.current) {
      injectStyles(cssVars, isDark, darkClass, targetElement);
      prevStyles.current = cssVars;
    }

    // Toggle dark class on <html>
    const root = document.documentElement;
    if (isDark) {
      root.classList.add(darkClass);
    } else {
      root.classList.remove(darkClass);
    }

    // Set data-theme attribute for debugging / CSS targeting
    root.setAttribute("data-theme", activeTheme ?? "default");
    root.setAttribute("data-mode", theme);
  }, [theme, activeTheme, themes, darkClass, targetElement]);

  // ─────────────────────────────────────────────
  //  Actions
  // ─────────────────────────────────────────────

  const setMode = useCallback(
    (newMode: ThemeMode) => {
      setModeState(newMode);
      setStored("mode", newMode);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [storageKey, disablePersistence]
  );

  const toggleTheme = useCallback(() => {
    setMode(theme === "dark" ? "light" : "dark");
  }, [theme, setMode]);

  const applyTheme = useCallback(
    (themeName: string) => {
      setActiveTheme(themeName);
      setStored("activeTheme", themeName);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [storageKey, disablePersistence]
  );

  const registerTheme = useCallback((config: ThemeConfig) => {
    setThemes((prev) => ({ ...prev, [config.name]: config }));
  }, []);

  const removeTheme = useCallback((themeName: string) => {
    setThemes((prev) => {
      const next = { ...prev };
      delete next[themeName];
      return next;
    });
    setActiveTheme((prev) => (prev === themeName ? null : prev));
  }, []);

  const resetTheme = useCallback(() => {
    setActiveTheme(null);
    setModeState(defaultMode);
    setStored("activeTheme", null);
    setStored("mode", defaultMode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultMode, storageKey, disablePersistence]);

  // ─────────────────────────────────────────────
  //  Context Value
  // ─────────────────────────────────────────────

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      mode,
      themes,
      activeTheme,
      toggleTheme,
      setMode,
      applyTheme,
      registerTheme,
      removeTheme,
      resetTheme,
      systemPrefersDark,
    }),
    [
      theme,
      mode,
      themes,
      activeTheme,
      toggleTheme,
      setMode,
      applyTheme,
      registerTheme,
      removeTheme,
      resetTheme,
      systemPrefersDark,
    ]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

// ─────────────────────────────────────────────
//  Hook
// ─────────────────────────────────────────────

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error(
      "[react-theme-forge] useTheme must be used within a <ThemeProvider>."
    );
  }
  return context;
}

export { ThemeContext };
