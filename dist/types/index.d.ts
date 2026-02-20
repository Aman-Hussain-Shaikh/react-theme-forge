export type ThemeMode = "light" | "dark" | "system";
export interface ThemeColors {
    primary: string;
    primaryForeground: string;
    secondary: string;
    secondaryForeground: string;
    background: string;
    foreground: string;
    card: string;
    cardForeground: string;
    border: string;
    input: string;
    ring: string;
    muted: string;
    mutedForeground: string;
    accent: string;
    accentForeground: string;
    destructive: string;
    destructiveForeground: string;
    success: string;
    successForeground: string;
    warning: string;
    warningForeground: string;
}
export interface ThemeRadius {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
}
export interface ThemeFonts {
    sans: string;
    mono: string;
    heading: string;
}
export interface ThemeConfig {
    name: string;
    colors: {
        light: Partial<ThemeColors>;
        dark: Partial<ThemeColors>;
    };
    radius?: Partial<ThemeRadius>;
    fonts?: Partial<ThemeFonts>;
}
export interface ThemeContextValue {
    /** Current active resolved theme: "light" | "dark" */
    theme: "light" | "dark";
    /** Raw mode including "system" */
    mode: ThemeMode;
    /** All registered custom themes */
    themes: Record<string, ThemeConfig>;
    /** Name of the currently applied custom theme, if any */
    activeTheme: string | null;
    /** Toggle between light and dark */
    toggleTheme: () => void;
    /** Set mode explicitly */
    setMode: (mode: ThemeMode) => void;
    /** Apply a registered custom theme by name */
    applyTheme: (themeName: string) => void;
    /** Register a new custom theme */
    registerTheme: (config: ThemeConfig) => void;
    /** Remove a theme */
    removeTheme: (themeName: string) => void;
    /** Reset to default theme */
    resetTheme: () => void;
    /** Check if system prefers dark */
    systemPrefersDark: boolean;
}
export interface ThemeProviderProps {
    children: React.ReactNode;
    /** Default mode on first load. Default: "system" */
    defaultMode?: ThemeMode;
    /** Default custom theme name to apply */
    defaultTheme?: string;
    /** Key used for localStorage persistence. Default: "rtf-theme" */
    storageKey?: string;
    /** Custom themes to register at startup */
    themes?: ThemeConfig[];
    /** CSS class applied to <html> for dark mode. Default: "dark" */
    darkClass?: string;
    /** Apply CSS variables to a custom element instead of :root */
    targetElement?: string;
    /** Disable localStorage persistence */
    disablePersistence?: boolean;
}
