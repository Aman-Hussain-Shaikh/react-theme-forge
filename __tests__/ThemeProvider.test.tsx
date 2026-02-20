import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ThemeProvider, useTheme } from "../src/components/ThemeProvider";
import { ThemeToggle } from "../src/components/ThemeToggle";
import { useIsDark, useThemeValue } from "../src/hooks/useThemeColor";

// ─── Helper component to expose context ───
const ThemeReader = ({ onRender }: { onRender: (v: ReturnType<typeof useTheme>) => void }) => {
  const ctx = useTheme();
  onRender(ctx);
  return null;
};

const renderWithProvider = (
  ui: React.ReactElement,
  providerProps = {}
) =>
  render(
    <ThemeProvider disablePersistence {...providerProps}>
      {ui}
    </ThemeProvider>
  );

// ─────────────────────────────────────────────
//  ThemeProvider Tests
// ─────────────────────────────────────────────

describe("ThemeProvider", () => {
  test("throws when useTheme is used outside provider", () => {
    const consoleError = jest.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<ThemeReader onRender={() => {}} />)).toThrow(
      "[react-theme-forge] useTheme must be used within a <ThemeProvider>."
    );
    consoleError.mockRestore();
  });

  test("provides default light mode context", () => {
    let ctx!: ReturnType<typeof useTheme>;
    renderWithProvider(<ThemeReader onRender={(v) => (ctx = v)} />, {
      defaultMode: "light",
    });
    expect(ctx.theme).toBe("light");
    expect(ctx.mode).toBe("light");
  });

  test("provides dark mode context", () => {
    let ctx!: ReturnType<typeof useTheme>;
    renderWithProvider(<ThemeReader onRender={(v) => (ctx = v)} />, {
      defaultMode: "dark",
    });
    expect(ctx.theme).toBe("dark");
  });

  test("toggleTheme switches between light and dark", () => {
    let ctx!: ReturnType<typeof useTheme>;
    renderWithProvider(<ThemeReader onRender={(v) => (ctx = v)} />, {
      defaultMode: "light",
    });
    act(() => ctx.toggleTheme());
    expect(ctx.theme).toBe("dark");
    act(() => ctx.toggleTheme());
    expect(ctx.theme).toBe("light");
  });

  test("setMode works correctly", () => {
    let ctx!: ReturnType<typeof useTheme>;
    renderWithProvider(<ThemeReader onRender={(v) => (ctx = v)} />, {
      defaultMode: "light",
    });
    act(() => ctx.setMode("dark"));
    expect(ctx.mode).toBe("dark");
    expect(ctx.theme).toBe("dark");
  });

  test("applyTheme sets activeTheme", () => {
    let ctx!: ReturnType<typeof useTheme>;
    renderWithProvider(<ThemeReader onRender={(v) => (ctx = v)} />);
    act(() => ctx.applyTheme("ocean"));
    expect(ctx.activeTheme).toBe("ocean");
  });

  test("resetTheme clears activeTheme", () => {
    let ctx!: ReturnType<typeof useTheme>;
    renderWithProvider(<ThemeReader onRender={(v) => (ctx = v)} />);
    act(() => ctx.applyTheme("ocean"));
    act(() => ctx.resetTheme());
    expect(ctx.activeTheme).toBeNull();
  });

  test("registerTheme adds a new theme", () => {
    let ctx!: ReturnType<typeof useTheme>;
    renderWithProvider(<ThemeReader onRender={(v) => (ctx = v)} />);
    act(() =>
      ctx.registerTheme({
        name: "custom",
        colors: { light: { primary: "0 100% 50%" }, dark: {} },
      })
    );
    expect(ctx.themes["custom"]).toBeDefined();
  });

  test("removeTheme deletes a theme", () => {
    let ctx!: ReturnType<typeof useTheme>;
    renderWithProvider(<ThemeReader onRender={(v) => (ctx = v)} />);
    act(() =>
      ctx.registerTheme({
        name: "temp",
        colors: { light: {}, dark: {} },
      })
    );
    act(() => ctx.removeTheme("temp"));
    expect(ctx.themes["temp"]).toBeUndefined();
  });
});

// ─────────────────────────────────────────────
//  ThemeToggle Tests
// ─────────────────────────────────────────────

describe("ThemeToggle", () => {
  test("renders icon toggle button", () => {
    renderWithProvider(<ThemeToggle />, { defaultMode: "light" });
    expect(
      screen.getByRole("button", { name: /switch to dark mode/i })
    ).toBeInTheDocument();
  });

  test("clicking icon toggle changes theme", () => {
    let ctx!: ReturnType<typeof useTheme>;
    renderWithProvider(
      <>
        <ThemeToggle />
        <ThemeReader onRender={(v) => (ctx = v)} />
      </>,
      { defaultMode: "light" }
    );
    fireEvent.click(screen.getByRole("button", { name: /switch to dark mode/i }));
    expect(ctx.theme).toBe("dark");
  });

  test("renders segmented variant", () => {
    renderWithProvider(<ThemeToggle variant="segmented" />);
    expect(screen.getByRole("button", { name: /light/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /dark/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /system/i })).toBeInTheDocument();
  });
});

// ─────────────────────────────────────────────
//  Utility Hooks
// ─────────────────────────────────────────────

describe("useIsDark", () => {
  const IsDarkReader = ({ onRender }: { onRender: (v: boolean) => void }) => {
    const isDark = useIsDark();
    onRender(isDark);
    return null;
  };

  test("returns false in light mode", () => {
    let isDark = true;
    renderWithProvider(<IsDarkReader onRender={(v) => (isDark = v)} />, {
      defaultMode: "light",
    });
    expect(isDark).toBe(false);
  });

  test("returns true in dark mode", () => {
    let isDark = false;
    renderWithProvider(<IsDarkReader onRender={(v) => (isDark = v)} />, {
      defaultMode: "dark",
    });
    expect(isDark).toBe(true);
  });
});

describe("useThemeValue", () => {
  const ValueReader = ({
    onRender,
  }: {
    onRender: (v: string) => void;
  }) => {
    const val = useThemeValue("light-value", "dark-value");
    onRender(val);
    return null;
  };

  test("returns lightValue in light mode", () => {
    let val = "";
    renderWithProvider(<ValueReader onRender={(v) => (val = v)} />, {
      defaultMode: "light",
    });
    expect(val).toBe("light-value");
  });

  test("returns darkValue in dark mode", () => {
    let val = "";
    renderWithProvider(<ValueReader onRender={(v) => (val = v)} />, {
      defaultMode: "dark",
    });
    expect(val).toBe("dark-value");
  });
});
