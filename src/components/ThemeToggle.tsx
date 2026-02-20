import React from "react";
import { useTheme } from "./ThemeProvider";

// ─────────────────────────────────────────────
//  SVG Icons
// ─────────────────────────────────────────────

const SunIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const SystemIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);

// ─────────────────────────────────────────────
//  ThemeToggle
// ─────────────────────────────────────────────

export interface ThemeToggleProps {
  /** "icon" shows one button that toggles, "segmented" shows Light/Dark/System buttons */
  variant?: "icon" | "segmented";
  /** Additional CSS classes */
  className?: string;
  /** Size of the icon button. Default: "md" */
  size?: "sm" | "md" | "lg";
  /** Show label next to icon */
  showLabel?: boolean;
  /** Custom aria-label */
  ariaLabel?: string;
}

const sizeMap = {
  sm: "h-7 w-7 text-xs",
  md: "h-9 w-9 text-sm",
  lg: "h-11 w-11 text-base",
};

export function ThemeToggle({
  variant = "icon",
  className = "",
  size = "md",
  showLabel = false,
  ariaLabel,
}: ThemeToggleProps) {
  const { theme, mode, toggleTheme, setMode } = useTheme();

  if (variant === "segmented") {
    return (
      <div
        className={`inline-flex items-center rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--muted))] p-1 gap-1 ${className}`}
        role="group"
        aria-label="Theme selector"
      >
        {(
          [
            { value: "light", icon: <SunIcon />, label: "Light" },
            { value: "dark", icon: <MoonIcon />, label: "Dark" },
            { value: "system", icon: <SystemIcon />, label: "System" },
          ] as const
        ).map(({ value, icon, label }) => {
          const isActive = mode === value;
          return (
            <button
              key={value}
              onClick={() => setMode(value)}
              aria-pressed={isActive}
              className={[
                "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-all",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
                isActive
                  ? "bg-[hsl(var(--background))] text-[hsl(var(--foreground))] shadow-sm"
                  : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]",
              ].join(" ")}
            >
              {icon}
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  // Icon variant
  const label = ariaLabel ?? `Switch to ${theme === "dark" ? "light" : "dark"} mode`;

  return (
    <button
      onClick={toggleTheme}
      aria-label={label}
      className={[
        "inline-flex items-center justify-center rounded-md",
        "text-[hsl(var(--foreground))] bg-transparent",
        "hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))]",
        "border border-[hsl(var(--border))]",
        "transition-colors duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
        sizeMap[size],
        className,
      ].join(" ")}
    >
      {theme === "dark" ? <SunIcon /> : <MoonIcon />}
      {showLabel && (
        <span className="ml-2 text-sm font-medium">
          {theme === "dark" ? "Light" : "Dark"}
        </span>
      )}
    </button>
  );
}

// ─────────────────────────────────────────────
//  ThemePicker  — choose from all available themes
// ─────────────────────────────────────────────

export interface ThemePickerProps {
  className?: string;
  showPreview?: boolean;
}

export function ThemePicker({ className = "", showPreview = true }: ThemePickerProps) {
  const { themes, activeTheme, applyTheme, resetTheme } = useTheme();

  const themeList = [
    { name: "default", label: "Default", primary: "221 83% 53%" },
    ...Object.values(themes).map((t) => ({
      name: t.name,
      label: t.name.charAt(0).toUpperCase() + t.name.slice(1),
      primary: t.colors?.light?.primary ?? "221 83% 53%",
    })),
  ];

  return (
    <div
      className={`flex flex-wrap gap-2 ${className}`}
      role="group"
      aria-label="Theme picker"
    >
      {themeList.map(({ name, label, primary }) => {
        const isActive = (activeTheme ?? "default") === name;
        return (
          <button
            key={name}
            onClick={() => (name === "default" ? resetTheme() : applyTheme(name))}
            aria-pressed={isActive}
            title={label}
            className={[
              "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium",
              "border transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
              isActive
                ? "border-[hsl(var(--primary))] text-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.08)]"
                : "border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--primary)/0.5)]",
            ].join(" ")}
          >
            {showPreview && (
              <span
                className="inline-block w-3 h-3 rounded-full"
                style={{ background: `hsl(${primary})` }}
                aria-hidden="true"
              />
            )}
            {label}
          </button>
        );
      })}
    </div>
  );
}
