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
export declare function useThemeColor(token: string, raw?: boolean): string;
/**
 * @returns true when the resolved theme is "dark"
 */
export declare function useIsDark(): boolean;
/**
 * Returns a value depending on the active theme.
 *
 * @example
 * const bg = useThemeValue("white", "gray-900");
 */
export declare function useThemeValue<T>(lightValue: T, darkValue: T): T;
/**
 * Temporarily adds a CSS transition to the document root
 * so theme changes animate smoothly.
 *
 * @example
 * const withTransition = useThemeTransition();
 * withTransition(() => applyTheme("ocean"));
 */
export declare function useThemeTransition(duration?: number): (fn: () => void) => void;
