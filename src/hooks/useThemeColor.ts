import { useCallback } from "react";
import { useTheme } from "../components/ThemeProvider";

// ─────────────────────────────────────────────
//  useThemeColor
//  Returns a CSS variable value for any token
// ─────────────────────────────────────────────

/**
 * Get the resolved CSS variable value for a given token.
 *
 * @example
 * const primary = useThemeColor("primary");
 * // Returns: "hsl(var(--primary))"
 *
 * const raw = useThemeColor("primary", true);
 * // Returns: "221 83% 53%" (raw HSL parts, no wrapper)
 */
export function useThemeColor(token: string, raw = false): string {
  if (raw) {
    if (typeof document === "undefined") return "";
    const value = getComputedStyle(document.documentElement)
      .getPropertyValue(`--${token.replace(/([A-Z])/g, "-$1").toLowerCase()}`)
      .trim();
    return value;
  }
  return `hsl(var(--${token.replace(/([A-Z])/g, "-$1").toLowerCase()}))`;
}

// ─────────────────────────────────────────────
//  useIsDark
//  Simple boolean shortcut
// ─────────────────────────────────────────────

/**
 * @returns true when the resolved theme is "dark"
 */
export function useIsDark(): boolean {
  const { theme } = useTheme();
  return theme === "dark";
}

// ─────────────────────────────────────────────
//  useThemeValue
//  Returns a value based on current theme
// ─────────────────────────────────────────────

/**
 * Returns a value depending on the active theme.
 *
 * @example
 * const bg = useThemeValue("white", "gray-900");
 */
export function useThemeValue<T>(lightValue: T, darkValue: T): T {
  const { theme } = useTheme();
  return theme === "dark" ? darkValue : lightValue;
}

// ─────────────────────────────────────────────
//  useThemeTransition
//  Smooth CSS transition helper
// ─────────────────────────────────────────────

/**
 * Temporarily adds a CSS transition to the document root
 * so theme changes animate smoothly.
 *
 * @example
 * const withTransition = useThemeTransition();
 * withTransition(() => applyTheme("ocean"));
 */
export function useThemeTransition(duration = 300) {
  const withTransition = useCallback(
    (fn: () => void) => {
      if (typeof document === "undefined") {
        fn();
        return;
      }
      const style = document.createElement("style");
      style.textContent = `*, *::before, *::after { transition: background-color ${duration}ms ease, color ${duration}ms ease, border-color ${duration}ms ease !important; }`;
      document.head.appendChild(style);
      fn();
      setTimeout(() => style.remove(), duration + 50);
    },
    [duration]
  );

  return withTransition;
}
