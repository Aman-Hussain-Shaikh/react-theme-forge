// ─────────────────────────────────────────────
//  react-theme-forge — Public API
// ─────────────────────────────────────────────

// Core provider & hook
export { ThemeProvider, useTheme } from "./components/ThemeProvider";

// UI Components
export { ThemeToggle, ThemePicker } from "./components/ThemeToggle";

// Hooks
export {
  useThemeColor,
  useIsDark,
  useThemeValue,
  useThemeTransition,
} from "./hooks/useThemeColor";

// Preset themes (so users can reference them)
export { presetThemes } from "./utils/themes";

// Types
export type {
  ThemeMode,
  ThemeColors,
  ThemeRadius,
  ThemeFonts,
  ThemeConfig,
  ThemeContextValue,
  ThemeProviderProps,
} from "./types";
