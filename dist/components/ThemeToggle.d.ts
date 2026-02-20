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
export declare function ThemeToggle({ variant, className, size, showLabel, ariaLabel, }: ThemeToggleProps): import("react/jsx-runtime").JSX.Element;
export interface ThemePickerProps {
    className?: string;
    showPreview?: boolean;
}
export declare function ThemePicker({ className, showPreview }: ThemePickerProps): import("react/jsx-runtime").JSX.Element;
