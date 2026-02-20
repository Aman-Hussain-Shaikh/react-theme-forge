import type { ThemeColors, ThemeConfig, ThemeRadius, ThemeFonts } from "../types";

// ─────────────────────────────────────────────
//  Default Color Tokens
// ─────────────────────────────────────────────

export const defaultLightColors: ThemeColors = {
  primary: "221 83% 53%",
  primaryForeground: "0 0% 100%",
  secondary: "210 40% 96%",
  secondaryForeground: "222 47% 11%",
  background: "0 0% 100%",
  foreground: "222 47% 11%",
  card: "0 0% 100%",
  cardForeground: "222 47% 11%",
  border: "214 32% 91%",
  input: "214 32% 91%",
  ring: "221 83% 53%",
  muted: "210 40% 96%",
  mutedForeground: "215 16% 47%",
  accent: "210 40% 96%",
  accentForeground: "222 47% 11%",
  destructive: "0 84% 60%",
  destructiveForeground: "0 0% 100%",
  success: "142 71% 45%",
  successForeground: "0 0% 100%",
  warning: "38 92% 50%",
  warningForeground: "0 0% 100%",
};

export const defaultDarkColors: ThemeColors = {
  primary: "217 91% 60%",
  primaryForeground: "0 0% 100%",
  secondary: "217 33% 17%",
  secondaryForeground: "210 40% 98%",
  background: "222 47% 7%",
  foreground: "210 40% 98%",
  card: "222 47% 11%",
  cardForeground: "210 40% 98%",
  border: "217 33% 17%",
  input: "217 33% 17%",
  ring: "217 91% 60%",
  muted: "217 33% 17%",
  mutedForeground: "215 20% 65%",
  accent: "217 33% 17%",
  accentForeground: "210 40% 98%",
  destructive: "0 62% 50%",
  destructiveForeground: "0 0% 100%",
  success: "142 71% 39%",
  successForeground: "0 0% 100%",
  warning: "38 92% 45%",
  warningForeground: "0 0% 100%",
};

export const defaultRadius: ThemeRadius = {
  sm: "0.25rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
  full: "9999px",
};

export const defaultFonts: ThemeFonts = {
  sans: "Inter, system-ui, -apple-system, sans-serif",
  mono: "JetBrains Mono, Fira Code, monospace",
  heading: "Inter, system-ui, -apple-system, sans-serif",
};

// ─────────────────────────────────────────────
//  Built-in Preset Themes
// ─────────────────────────────────────────────

export const presetThemes: Record<string, ThemeConfig> = {
  ocean: {
    name: "ocean",
    colors: {
      light: {
        primary: "201 96% 32%",
        primaryForeground: "0 0% 100%",
        background: "197 100% 98%",
        foreground: "202 80% 16%",
        card: "0 0% 100%",
        border: "197 40% 88%",
        accent: "197 71% 89%",
        accentForeground: "202 80% 16%",
      },
      dark: {
        primary: "200 100% 60%",
        primaryForeground: "202 80% 10%",
        background: "202 60% 8%",
        foreground: "197 80% 95%",
        card: "202 50% 12%",
        border: "202 40% 20%",
        accent: "202 40% 18%",
        accentForeground: "197 80% 95%",
      },
    },
  },

  forest: {
    name: "forest",
    colors: {
      light: {
        primary: "142 76% 36%",
        primaryForeground: "0 0% 100%",
        background: "138 40% 98%",
        foreground: "140 40% 10%",
        card: "0 0% 100%",
        border: "138 30% 88%",
        accent: "138 50% 90%",
        accentForeground: "140 40% 10%",
      },
      dark: {
        primary: "142 71% 55%",
        primaryForeground: "140 40% 7%",
        background: "140 30% 7%",
        foreground: "138 40% 95%",
        card: "140 25% 11%",
        border: "140 25% 18%",
        accent: "140 25% 16%",
        accentForeground: "138 40% 95%",
      },
    },
  },

  sunset: {
    name: "sunset",
    colors: {
      light: {
        primary: "15 90% 55%",
        primaryForeground: "0 0% 100%",
        background: "20 100% 99%",
        foreground: "15 40% 12%",
        card: "0 0% 100%",
        border: "20 40% 88%",
        accent: "30 80% 91%",
        accentForeground: "15 40% 12%",
      },
      dark: {
        primary: "15 90% 65%",
        primaryForeground: "15 40% 8%",
        background: "15 40% 8%",
        foreground: "20 60% 95%",
        card: "15 30% 12%",
        border: "15 30% 20%",
        accent: "15 30% 18%",
        accentForeground: "20 60% 95%",
      },
    },
  },

  rose: {
    name: "rose",
    colors: {
      light: {
        primary: "346 77% 50%",
        primaryForeground: "0 0% 100%",
        background: "345 100% 99%",
        foreground: "346 40% 12%",
        card: "0 0% 100%",
        border: "345 40% 88%",
        accent: "345 80% 93%",
        accentForeground: "346 40% 12%",
      },
      dark: {
        primary: "346 77% 65%",
        primaryForeground: "346 40% 8%",
        background: "346 30% 8%",
        foreground: "345 60% 95%",
        card: "346 25% 12%",
        border: "346 25% 20%",
        accent: "346 25% 18%",
        accentForeground: "345 60% 95%",
      },
    },
  },

  violet: {
    name: "violet",
    colors: {
      light: {
        primary: "263 70% 50%",
        primaryForeground: "0 0% 100%",
        background: "260 100% 99%",
        foreground: "263 40% 12%",
        card: "0 0% 100%",
        border: "260 40% 88%",
        accent: "260 80% 93%",
        accentForeground: "263 40% 12%",
      },
      dark: {
        primary: "263 70% 65%",
        primaryForeground: "263 40% 8%",
        background: "263 30% 8%",
        foreground: "260 60% 95%",
        card: "263 25% 12%",
        border: "263 25% 20%",
        accent: "263 25% 18%",
        accentForeground: "260 60% 95%",
      },
    },
  },
};

// ─────────────────────────────────────────────
//  CSS Variable Injector
// ─────────────────────────────────────────────

export function buildCSSVariables(
  colors: Partial<ThemeColors>,
  radius: Partial<ThemeRadius> = {},
  fonts: Partial<ThemeFonts> = {}
): string {
  const colorVars = Object.entries(colors)
    .map(([key, value]) => {
      const cssKey = key.replace(/([A-Z])/g, "-$1").toLowerCase();
      return `  --${cssKey}: ${value};`;
    })
    .join("\n");

  const radiusVars = Object.entries(radius)
    .map(([key, value]) => `  --radius-${key}: ${value};`)
    .join("\n");

  const fontVars = Object.entries(fonts)
    .map(([key, value]) => `  --font-${key}: ${value};`)
    .join("\n");

  return [colorVars, radiusVars, fontVars].filter(Boolean).join("\n");
}

export function injectStyles(
  cssVariables: string,
  isDark: boolean,
  darkClass: string,
  targetElement: string
): void {
  const styleId = "react-theme-forge-styles";
  let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;

  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = styleId;
    document.head.appendChild(styleEl);
  }

  const selector = targetElement !== ":root" ? targetElement : ":root";
  styleEl.textContent = `${selector} {\n${cssVariables}\n}`;
}

export function mergeColors(
  base: ThemeColors,
  overrides: Partial<ThemeColors>
): ThemeColors {
  return { ...base, ...overrides };
}
