import type { ThemeColors, ThemeConfig, ThemeRadius, ThemeFonts } from "../types";
export declare const defaultLightColors: ThemeColors;
export declare const defaultDarkColors: ThemeColors;
export declare const defaultRadius: ThemeRadius;
export declare const defaultFonts: ThemeFonts;
export declare const presetThemes: Record<string, ThemeConfig>;
export declare function buildCSSVariables(colors: Partial<ThemeColors>, radius?: Partial<ThemeRadius>, fonts?: Partial<ThemeFonts>): string;
export declare function injectStyles(cssVariables: string, isDark: boolean, darkClass: string, targetElement: string): void;
export declare function mergeColors(base: ThemeColors, overrides: Partial<ThemeColors>): ThemeColors;
