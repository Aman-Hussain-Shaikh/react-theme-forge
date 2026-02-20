# react-theme-forge

> 🎨 A powerful, zero-config theme engine for React apps — dynamic dark/light mode, CSS variables, 5 built-in presets, custom theme builder, and full Tailwind CSS v4 support.

[![npm version](https://img.shields.io/npm/v/react-theme-forge)](https://www.npmjs.com/package/react-theme-forge)
[![npm downloads](https://img.shields.io/npm/dm/react-theme-forge)](https://www.npmjs.com/package/react-theme-forge)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Bundle Size](https://img.shields.io/bundlephobia/minzip/react-theme-forge)](https://bundlephobia.com/package/react-theme-forge)

---

## ✨ Features

- 🌙 **Dark / Light / System** mode with one hook
- 🎨 **5 built-in preset themes** — Ocean, Forest, Sunset, Rose, Violet
- 🧩 **CSS Variables** — works perfectly with Tailwind CSS v3 and v4
- 🔌 **Zero config** — drop in `<ThemeProvider>` and you're done
- 💾 **localStorage persistence** — remembers user preference across sessions
- ⚡ **Custom themes** — define and register your own brand themes at runtime
- 🧱 **Ready-to-use components** — `<ThemeToggle>` and `<ThemePicker>`
- 📦 **Fully typed** — first-class TypeScript support
- 🪝 **Utility hooks** — `useIsDark`, `useThemeValue`, `useThemeTransition`
- 0️⃣ **Zero runtime dependencies** — only `react` as a peer dep

---

## 📦 Installation

```bash
npm install react-theme-forge
# or
yarn add react-theme-forge
# or
pnpm add react-theme-forge
```

---

## 🚀 Quick Start

### Step 1 — Create a Vite + React project

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
```

### Step 2 — Install Tailwind CSS v4

```bash
npm install tailwindcss @tailwindcss/vite
```

### Step 3 — Configure Vite (`vite.config.ts`)

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
```

### Step 4 — Configure Tailwind + theme tokens (`src/index.css`)

```css
@import "tailwindcss";

/* Enables dark: classes when <html> has class="dark" */
@custom-variant dark (&:where(.dark, .dark *));

/* Map CSS variables injected by react-theme-forge to Tailwind utilities */
@theme {
  --color-primary: hsl(var(--primary));
  --color-primary-foreground: hsl(var(--primary-foreground));
  --color-secondary: hsl(var(--secondary));
  --color-secondary-foreground: hsl(var(--secondary-foreground));
  --color-background: hsl(var(--background));
  --color-foreground: hsl(var(--foreground));
  --color-card: hsl(var(--card));
  --color-card-foreground: hsl(var(--card-foreground));
  --color-border: hsl(var(--border));
  --color-input: hsl(var(--input));
  --color-ring: hsl(var(--ring));
  --color-muted: hsl(var(--muted));
  --color-muted-foreground: hsl(var(--muted-foreground));
  --color-accent: hsl(var(--accent));
  --color-accent-foreground: hsl(var(--accent-foreground));
  --color-destructive: hsl(var(--destructive));
  --color-success: hsl(var(--success));
  --color-warning: hsl(var(--warning));
}
```

### Step 5 — Wrap your app with `<ThemeProvider>` (`src/main.tsx`)

```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { ThemeProvider } from 'react-theme-forge'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider defaultMode="system">
      <App />
    </ThemeProvider>
  </React.StrictMode>
)
```

### Step 6 — Use it in any component (`src/App.tsx`)

```tsx
import { useTheme, ThemeToggle, ThemePicker } from 'react-theme-forge'

function App() {
  const { theme, activeTheme } = useTheme()

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6 p-8">

      {/* Header with toggle */}
      <div className="flex items-center justify-between w-full max-w-md">
        <h1 className="text-foreground text-2xl font-bold">My App</h1>
        <ThemeToggle />
      </div>

      {/* Info card */}
      <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 space-y-2">
        <p className="text-foreground font-semibold">Active Theme</p>
        <p className="text-muted-foreground text-sm">
          Mode: <span className="text-primary font-medium">{theme}</span>
        </p>
        <p className="text-muted-foreground text-sm">
          Preset: <span className="text-primary font-medium">{activeTheme ?? 'default'}</span>
        </p>
      </div>

      {/* Light / Dark / System segmented control */}
      <ThemeToggle variant="segmented" />

      {/* Preset theme picker */}
      <div className="w-full max-w-md space-y-2">
        <p className="text-foreground font-medium text-sm">Pick a theme:</p>
        <ThemePicker />
      </div>

    </div>
  )
}

export default App
```

### Step 7 — Run it

```bash
npm run dev
```

---

## 📖 API Reference

### `<ThemeProvider>`

Wrap your entire app with this. It injects CSS variables, manages state, and persists preferences.

```tsx
<ThemeProvider
  defaultMode="system"       // "light" | "dark" | "system" (default: "system")
  defaultTheme="ocean"       // Apply a preset theme on load (optional)
  storageKey="my-app-theme"  // localStorage key prefix (default: "rtf-theme")
  themes={[myBrandTheme]}    // Register custom themes at startup (optional)
  darkClass="dark"           // Class added to <html> for dark mode (default: "dark")
  disablePersistence={false} // Disable localStorage (default: false)
>
  <App />
</ThemeProvider>
```

---

### `useTheme()` — the main hook

```ts
const {
  theme,             // "light" | "dark" — the resolved active theme
  mode,              // "light" | "dark" | "system" — raw setting
  activeTheme,       // string | null — name of the active custom/preset theme
  themes,            // Record<string, ThemeConfig> — all registered themes
  systemPrefersDark, // boolean — OS dark mode preference

  toggleTheme,       // () => void — toggle between light and dark
  setMode,           // (mode: ThemeMode) => void — set mode explicitly
  applyTheme,        // (name: string) => void — apply a registered theme by name
  registerTheme,     // (config: ThemeConfig) => void — add a custom theme at runtime
  removeTheme,       // (name: string) => void — remove a registered theme
  resetTheme,        // () => void — reset to default colors and mode
} = useTheme()
```

---

### `<ThemeToggle>`

A ready-to-use button component for switching themes.

```tsx
// Single icon button (default)
<ThemeToggle />

// With label text
<ThemeToggle showLabel />

// Segmented control: Light / Dark / System
<ThemeToggle variant="segmented" />

// Size variants: "sm" | "md" | "lg"
<ThemeToggle size="sm" />
<ThemeToggle size="md" />  {/* default */}
<ThemeToggle size="lg" />

// Custom class
<ThemeToggle className="my-4" />
```

---

### `<ThemePicker>`

A color-dot picker for switching between all registered themes.

```tsx
// With color preview dots (default)
<ThemePicker />

// Without color dots
<ThemePicker showPreview={false} />

// Custom class
<ThemePicker className="mt-4" />
```

---

### Utility Hooks

#### `useIsDark()`
```ts
const isDark = useIsDark() // boolean
```

#### `useThemeValue(lightVal, darkVal)`
```ts
// Returns the right value based on current theme
const icon = useThemeValue('☀️', '🌙')
const bgClass = useThemeValue('bg-white', 'bg-gray-900')
```

#### `useThemeColor(token, raw?)`
```ts
// Returns a CSS variable string ready for inline styles
const color = useThemeColor('primary')
// → "hsl(var(--primary))"

// Pass true to get the raw HSL value from the DOM
const raw = useThemeColor('primary', true)
// → "221 83% 53%"
```

#### `useThemeTransition(duration?)`
```ts
// Wraps a theme change in a smooth CSS transition
const withTransition = useThemeTransition(300)
withTransition(() => applyTheme('ocean'))
```

---

## 🎨 Built-in Preset Themes

Five beautiful presets are included out of the box. Use them via `<ThemePicker />` or apply programmatically.

| Name | Description |
|------|-------------|
| `ocean` | Deep blues and teals |
| `forest` | Greens and earth tones |
| `sunset` | Warm oranges and reds |
| `rose` | Soft pinks and magentas |
| `violet` | Rich purples |

```tsx
// Apply on load via ThemeProvider
<ThemeProvider defaultTheme="ocean">

// Or switch at runtime
const { applyTheme } = useTheme()
applyTheme('forest')
```

---

## 🛠️ Custom Themes

Create fully custom brand themes with your own color palette, border radius, and fonts.

```tsx
import { ThemeProvider } from 'react-theme-forge'
import type { ThemeConfig } from 'react-theme-forge'

// Define your brand theme
// Colors use HSL format as space-separated strings: "H S% L%"
const brandTheme: ThemeConfig = {
  name: 'brand',
  colors: {
    light: {
      primary: '245 60% 50%',
      primaryForeground: '0 0% 100%',
      background: '245 20% 98%',
      foreground: '245 40% 10%',
      card: '0 0% 100%',
      border: '245 20% 88%',
      accent: '245 50% 93%',
      accentForeground: '245 40% 10%',
    },
    dark: {
      primary: '245 70% 65%',
      primaryForeground: '245 40% 8%',
      background: '245 30% 8%',
      foreground: '245 20% 95%',
      card: '245 25% 12%',
      border: '245 25% 20%',
    },
  },
  radius: {
    md: '0.75rem',
    lg: '1rem',
  },
  fonts: {
    sans: 'Poppins, sans-serif',
    heading: 'Playfair Display, serif',
  },
}

// Register at startup
<ThemeProvider themes={[brandTheme]}>
  <App />
</ThemeProvider>

// Or register dynamically inside a component
const { registerTheme, applyTheme } = useTheme()
registerTheme(brandTheme)
applyTheme('brand')
```

---

## 💡 Real-world Examples

### Navbar with toggle

```tsx
import { ThemeToggle } from 'react-theme-forge'

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background px-6 py-3 flex items-center justify-between">
      <span className="font-bold text-foreground text-xl">MyApp</span>
      <ThemeToggle />
    </header>
  )
}
```

### Settings page

```tsx
import { ThemeToggle, ThemePicker, useTheme } from 'react-theme-forge'

export function AppearanceSettings() {
  const { theme, activeTheme } = useTheme()

  return (
    <section className="space-y-6 p-6">
      <div>
        <h3 className="text-foreground font-semibold mb-2">Color Mode</h3>
        <ThemeToggle variant="segmented" />
      </div>
      <div>
        <h3 className="text-foreground font-semibold mb-2">Theme</h3>
        <ThemePicker />
      </div>
      <p className="text-muted-foreground text-sm">
        Currently using: {activeTheme ?? 'Default'} in {theme} mode
      </p>
    </section>
  )
}
```

### Conditional styling

```tsx
import { useIsDark, useThemeValue } from 'react-theme-forge'

export function HeroCard() {
  const isDark = useIsDark()
  const shadow = useThemeValue('shadow-lg', 'shadow-none')

  return (
    <div className={`bg-card border border-border rounded-2xl p-8 ${shadow}`}>
      <h2 className="text-foreground text-3xl font-bold">
        {isDark ? '🌙 Good evening' : '☀️ Good morning'}
      </h2>
      <p className="text-muted-foreground mt-2">
        Your theme adapts automatically.
      </p>
    </div>
  )
}
```

### Animated theme switch

```tsx
import { useTheme, useThemeTransition } from 'react-theme-forge'

export function AnimatedThemeSwitcher() {
  const { applyTheme } = useTheme()
  const withTransition = useThemeTransition(400)

  const themes = ['ocean', 'forest', 'sunset', 'rose', 'violet']

  return (
    <div className="flex gap-2">
      {themes.map(name => (
        <button
          key={name}
          onClick={() => withTransition(() => applyTheme(name))}
          className="px-3 py-1.5 rounded-full border border-border text-foreground text-sm hover:bg-accent transition-colors"
        >
          {name}
        </button>
      ))}
    </div>
  )
}
```

---

## 🔧 CSS Variables Reference

All variables are injected into `:root` as raw HSL values (without `hsl()` wrapper), enabling Tailwind's opacity modifier syntax like `bg-primary/50`.

| Variable | Tailwind class | Description |
|----------|---------------|-------------|
| `--primary` | `bg-primary`, `text-primary` | Brand primary color |
| `--primary-foreground` | `text-primary-foreground` | Text on primary backgrounds |
| `--secondary` | `bg-secondary` | Secondary color |
| `--background` | `bg-background` | Page background |
| `--foreground` | `text-foreground` | Default text |
| `--card` | `bg-card` | Card background |
| `--card-foreground` | `text-card-foreground` | Text on cards |
| `--border` | `border-border` | Border color |
| `--input` | `border-input` | Input border |
| `--ring` | `ring-ring` | Focus ring |
| `--muted` | `bg-muted` | Muted background |
| `--muted-foreground` | `text-muted-foreground` | Muted text |
| `--accent` | `bg-accent` | Hover/accent background |
| `--accent-foreground` | `text-accent-foreground` | Text on accent |
| `--destructive` | `bg-destructive` | Error/danger color |
| `--success` | `bg-success` | Success color |
| `--warning` | `bg-warning` | Warning color |
| `--radius-sm/md/lg/xl` | — | Border radius tokens |
| `--font-sans/mono/heading` | — | Font family tokens |

---

## 📁 Package Structure

```
react-theme-forge/
├── dist/
│   ├── index.js          ← CommonJS build
│   ├── index.esm.js      ← ES Module build
│   └── index.d.ts        ← TypeScript declarations
└── src/
    ├── index.ts                        ← Public API
    ├── types/index.ts                  ← TypeScript types
    ├── components/
    │   ├── ThemeProvider.tsx           ← Core context + useTheme
    │   └── ThemeToggle.tsx             ← ThemeToggle + ThemePicker
    ├── hooks/
    │   └── useThemeColor.ts            ← Utility hooks
    └── utils/
        └── themes.ts                   ← Presets + CSS injector
```

---

## 🔄 Changelog

### v1.0.0
- Initial release
- ThemeProvider with dark/light/system modes
- 5 built-in preset themes
- ThemeToggle and ThemePicker components
- useIsDark, useThemeValue, useThemeColor, useThemeTransition hooks
- Full TypeScript support
- localStorage persistence
- Tailwind CSS v3 and v4 support

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

```bash
git clone https://github.com/aman-hussain-shaikh/react-theme-forge
cd react-theme-forge
npm install
npm test        # run tests
npm run build   # build package
```

1. Fork the repo
2. Create a branch: `git checkout -b feat/your-feature`
3. Commit your changes: `git commit -m 'feat: add something awesome'`
4. Push and open a Pull Request

---

## 📄 License

MIT © [Aman Hussain Shaikh](https://github.com/aman-hussain-shaikh)

---

<p align="center">
  Made with ❤️ · <a href="https://www.npmjs.com/package/react-theme-forge">npm</a> · <a href="https://github.com/aman-hussain-shaikh/react-theme-forge">GitHub</a>
</p>
