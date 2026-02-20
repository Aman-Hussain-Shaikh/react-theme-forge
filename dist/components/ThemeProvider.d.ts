import React from "react";
import type { ThemeContextValue, ThemeProviderProps } from "../types";
declare const ThemeContext: React.Context<ThemeContextValue | null>;
export declare function ThemeProvider({ children, defaultMode, defaultTheme, storageKey, themes: initialThemes, darkClass, targetElement, disablePersistence, }: ThemeProviderProps): import("react/jsx-runtime").JSX.Element;
export declare function useTheme(): ThemeContextValue;
export { ThemeContext };
