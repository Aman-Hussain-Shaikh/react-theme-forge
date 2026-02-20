'use strict';

var jsxRuntime = require('react/jsx-runtime');
var react = require('react');

// ─────────────────────────────────────────────
//  Default Color Tokens
// ─────────────────────────────────────────────
const defaultLightColors = {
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
const defaultDarkColors = {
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
const defaultRadius = {
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
    full: "9999px",
};
const defaultFonts = {
    sans: "Inter, system-ui, -apple-system, sans-serif",
    mono: "JetBrains Mono, Fira Code, monospace",
    heading: "Inter, system-ui, -apple-system, sans-serif",
};
// ─────────────────────────────────────────────
//  Built-in Preset Themes
// ─────────────────────────────────────────────
const presetThemes = {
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
function buildCSSVariables(colors, radius = {}, fonts = {}) {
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
function injectStyles(cssVariables, isDark, darkClass, targetElement) {
    const styleId = "react-theme-forge-styles";
    let styleEl = document.getElementById(styleId);
    if (!styleEl) {
        styleEl = document.createElement("style");
        styleEl.id = styleId;
        document.head.appendChild(styleEl);
    }
    const selector = targetElement !== ":root" ? targetElement : ":root";
    styleEl.textContent = `${selector} {\n${cssVariables}\n}`;
}
function mergeColors(base, overrides) {
    return Object.assign(Object.assign({}, base), overrides);
}

// ─────────────────────────────────────────────
//  Context
// ─────────────────────────────────────────────
const ThemeContext = react.createContext(null);
// ─────────────────────────────────────────────
//  Provider
// ─────────────────────────────────────────────
function ThemeProvider({ children, defaultMode = "system", defaultTheme, storageKey = "rtf-theme", themes: initialThemes = [], darkClass = "dark", targetElement = ":root", disablePersistence = false, }) {
    // ── Registered themes (presets + user-provided) ──
    const [themes, setThemes] = react.useState(() => {
        const all = Object.assign({}, presetThemes);
        initialThemes.forEach((t) => (all[t.name] = t));
        return all;
    });
    // ── Persist / restore from localStorage ──
    const getStored = (key, fallback) => {
        if (disablePersistence || typeof window === "undefined")
            return fallback;
        try {
            const val = localStorage.getItem(`${storageKey}-${key}`);
            return val !== null ? JSON.parse(val) : fallback;
        }
        catch (_a) {
            return fallback;
        }
    };
    const setStored = (key, value) => {
        if (disablePersistence || typeof window === "undefined")
            return;
        try {
            localStorage.setItem(`${storageKey}-${key}`, JSON.stringify(value));
        }
        catch (_a) { }
    };
    const [mode, setModeState] = react.useState(() => getStored("mode", defaultMode));
    const [activeTheme, setActiveTheme] = react.useState(() => getStored("activeTheme", defaultTheme !== null && defaultTheme !== void 0 ? defaultTheme : null));
    // ── Detect system preference ──
    const [systemPrefersDark, setSystemPrefersDark] = react.useState(() => {
        if (typeof window === "undefined")
            return false;
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    });
    react.useEffect(() => {
        if (typeof window === "undefined")
            return;
        const mq = window.matchMedia("(prefers-color-scheme: dark)");
        const handler = (e) => setSystemPrefersDark(e.matches);
        mq.addEventListener("change", handler);
        return () => mq.removeEventListener("change", handler);
    }, []);
    // ── Resolved theme: light or dark ──
    const theme = react.useMemo(() => {
        if (mode === "system")
            return systemPrefersDark ? "dark" : "light";
        return mode;
    }, [mode, systemPrefersDark]);
    // ── Apply CSS variables whenever theme/activeTheme changes ──
    const prevStyles = react.useRef("");
    react.useEffect(() => {
        var _a, _b, _c, _d, _e, _f;
        if (typeof document === "undefined")
            return;
        const isDark = theme === "dark";
        const customTheme = activeTheme ? themes[activeTheme] : null;
        // Merge default colors with custom theme overrides
        const lightColors = mergeColors(defaultLightColors, (_b = (_a = customTheme === null || customTheme === void 0 ? void 0 : customTheme.colors) === null || _a === void 0 ? void 0 : _a.light) !== null && _b !== void 0 ? _b : {});
        const darkColors = mergeColors(defaultDarkColors, (_d = (_c = customTheme === null || customTheme === void 0 ? void 0 : customTheme.colors) === null || _c === void 0 ? void 0 : _c.dark) !== null && _d !== void 0 ? _d : {});
        const activeColors = isDark ? darkColors : lightColors;
        const radius = Object.assign(Object.assign({}, defaultRadius), ((_e = customTheme === null || customTheme === void 0 ? void 0 : customTheme.radius) !== null && _e !== void 0 ? _e : {}));
        const fonts = Object.assign(Object.assign({}, defaultFonts), ((_f = customTheme === null || customTheme === void 0 ? void 0 : customTheme.fonts) !== null && _f !== void 0 ? _f : {}));
        const cssVars = buildCSSVariables(activeColors, radius, fonts);
        if (cssVars !== prevStyles.current) {
            injectStyles(cssVars, isDark, darkClass, targetElement);
            prevStyles.current = cssVars;
        }
        // Toggle dark class on <html>
        const root = document.documentElement;
        if (isDark) {
            root.classList.add(darkClass);
        }
        else {
            root.classList.remove(darkClass);
        }
        // Set data-theme attribute for debugging / CSS targeting
        root.setAttribute("data-theme", activeTheme !== null && activeTheme !== void 0 ? activeTheme : "default");
        root.setAttribute("data-mode", theme);
    }, [theme, activeTheme, themes, darkClass, targetElement]);
    // ─────────────────────────────────────────────
    //  Actions
    // ─────────────────────────────────────────────
    const setMode = react.useCallback((newMode) => {
        setModeState(newMode);
        setStored("mode", newMode);
    }, 
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [storageKey, disablePersistence]);
    const toggleTheme = react.useCallback(() => {
        setMode(theme === "dark" ? "light" : "dark");
    }, [theme, setMode]);
    const applyTheme = react.useCallback((themeName) => {
        setActiveTheme(themeName);
        setStored("activeTheme", themeName);
    }, 
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [storageKey, disablePersistence]);
    const registerTheme = react.useCallback((config) => {
        setThemes((prev) => (Object.assign(Object.assign({}, prev), { [config.name]: config })));
    }, []);
    const removeTheme = react.useCallback((themeName) => {
        setThemes((prev) => {
            const next = Object.assign({}, prev);
            delete next[themeName];
            return next;
        });
        setActiveTheme((prev) => (prev === themeName ? null : prev));
    }, []);
    const resetTheme = react.useCallback(() => {
        setActiveTheme(null);
        setModeState(defaultMode);
        setStored("activeTheme", null);
        setStored("mode", defaultMode);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [defaultMode, storageKey, disablePersistence]);
    // ─────────────────────────────────────────────
    //  Context Value
    // ─────────────────────────────────────────────
    const value = react.useMemo(() => ({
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
    }), [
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
    ]);
    return (jsxRuntime.jsx(ThemeContext.Provider, { value: value, children: children }));
}
// ─────────────────────────────────────────────
//  Hook
// ─────────────────────────────────────────────
function useTheme() {
    const context = react.useContext(ThemeContext);
    if (!context) {
        throw new Error("[react-theme-forge] useTheme must be used within a <ThemeProvider>.");
    }
    return context;
}

// ─────────────────────────────────────────────
//  SVG Icons
// ─────────────────────────────────────────────
const SunIcon = () => (jsxRuntime.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [jsxRuntime.jsx("circle", { cx: "12", cy: "12", r: "4" }), jsxRuntime.jsx("path", { d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" })] }));
const MoonIcon = () => (jsxRuntime.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: jsxRuntime.jsx("path", { d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" }) }));
const SystemIcon = () => (jsxRuntime.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [jsxRuntime.jsx("rect", { x: "2", y: "3", width: "20", height: "14", rx: "2", ry: "2" }), jsxRuntime.jsx("line", { x1: "8", y1: "21", x2: "16", y2: "21" }), jsxRuntime.jsx("line", { x1: "12", y1: "17", x2: "12", y2: "21" })] }));
const sizeMap = {
    sm: "h-7 w-7 text-xs",
    md: "h-9 w-9 text-sm",
    lg: "h-11 w-11 text-base",
};
function ThemeToggle({ variant = "icon", className = "", size = "md", showLabel = false, ariaLabel, }) {
    const { theme, mode, toggleTheme, setMode } = useTheme();
    if (variant === "segmented") {
        return (jsxRuntime.jsx("div", { className: `inline-flex items-center rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--muted))] p-1 gap-1 ${className}`, role: "group", "aria-label": "Theme selector", children: [
                { value: "light", icon: jsxRuntime.jsx(SunIcon, {}), label: "Light" },
                { value: "dark", icon: jsxRuntime.jsx(MoonIcon, {}), label: "Dark" },
                { value: "system", icon: jsxRuntime.jsx(SystemIcon, {}), label: "System" },
            ].map(({ value, icon, label }) => {
                const isActive = mode === value;
                return (jsxRuntime.jsxs("button", { onClick: () => setMode(value), "aria-pressed": isActive, className: [
                        "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-all",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
                        isActive
                            ? "bg-[hsl(var(--background))] text-[hsl(var(--foreground))] shadow-sm"
                            : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]",
                    ].join(" "), children: [icon, jsxRuntime.jsx("span", { children: label })] }, value));
            }) }));
    }
    // Icon variant
    const label = ariaLabel !== null && ariaLabel !== void 0 ? ariaLabel : `Switch to ${theme === "dark" ? "light" : "dark"} mode`;
    return (jsxRuntime.jsxs("button", { onClick: toggleTheme, "aria-label": label, className: [
            "inline-flex items-center justify-center rounded-md",
            "text-[hsl(var(--foreground))] bg-transparent",
            "hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))]",
            "border border-[hsl(var(--border))]",
            "transition-colors duration-200",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
            sizeMap[size],
            className,
        ].join(" "), children: [theme === "dark" ? jsxRuntime.jsx(SunIcon, {}) : jsxRuntime.jsx(MoonIcon, {}), showLabel && (jsxRuntime.jsx("span", { className: "ml-2 text-sm font-medium", children: theme === "dark" ? "Light" : "Dark" }))] }));
}
function ThemePicker({ className = "", showPreview = true }) {
    const { themes, activeTheme, applyTheme, resetTheme } = useTheme();
    const themeList = [
        { name: "default", label: "Default", primary: "221 83% 53%" },
        ...Object.values(themes).map((t) => {
            var _a, _b, _c;
            return ({
                name: t.name,
                label: t.name.charAt(0).toUpperCase() + t.name.slice(1),
                primary: (_c = (_b = (_a = t.colors) === null || _a === void 0 ? void 0 : _a.light) === null || _b === void 0 ? void 0 : _b.primary) !== null && _c !== void 0 ? _c : "221 83% 53%",
            });
        }),
    ];
    return (jsxRuntime.jsx("div", { className: `flex flex-wrap gap-2 ${className}`, role: "group", "aria-label": "Theme picker", children: themeList.map(({ name, label, primary }) => {
            const isActive = (activeTheme !== null && activeTheme !== void 0 ? activeTheme : "default") === name;
            return (jsxRuntime.jsxs("button", { onClick: () => (name === "default" ? resetTheme() : applyTheme(name)), "aria-pressed": isActive, title: label, className: [
                    "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium",
                    "border transition-all duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
                    isActive
                        ? "border-[hsl(var(--primary))] text-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.08)]"
                        : "border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--primary)/0.5)]",
                ].join(" "), children: [showPreview && (jsxRuntime.jsx("span", { className: "inline-block w-3 h-3 rounded-full", style: { background: `hsl(${primary})` }, "aria-hidden": "true" })), label] }, name));
        }) }));
}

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
function useThemeColor(token, raw = false) {
    if (raw) {
        if (typeof document === "undefined")
            return "";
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
function useIsDark() {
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
function useThemeValue(lightValue, darkValue) {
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
function useThemeTransition(duration = 300) {
    const withTransition = react.useCallback((fn) => {
        if (typeof document === "undefined") {
            fn();
            return;
        }
        const style = document.createElement("style");
        style.textContent = `*, *::before, *::after { transition: background-color ${duration}ms ease, color ${duration}ms ease, border-color ${duration}ms ease !important; }`;
        document.head.appendChild(style);
        fn();
        setTimeout(() => style.remove(), duration + 50);
    }, [duration]);
    return withTransition;
}

exports.ThemePicker = ThemePicker;
exports.ThemeProvider = ThemeProvider;
exports.ThemeToggle = ThemeToggle;
exports.presetThemes = presetThemes;
exports.useIsDark = useIsDark;
exports.useTheme = useTheme;
exports.useThemeColor = useThemeColor;
exports.useThemeTransition = useThemeTransition;
exports.useThemeValue = useThemeValue;
//# sourceMappingURL=index.js.map
