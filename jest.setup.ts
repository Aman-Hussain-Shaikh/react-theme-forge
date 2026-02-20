// Mock window.matchMedia — not implemented in jsdom
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Mock window.getComputedStyle CSS variable support
const originalGetComputedStyle = window.getComputedStyle;
window.getComputedStyle = (el, ...args) => {
  const style = originalGetComputedStyle(el, ...args);
  const originalGetPropertyValue = style.getPropertyValue.bind(style);
  style.getPropertyValue = (prop: string) => {
    if (prop.startsWith("--")) return "";
    return originalGetPropertyValue(prop);
  };
  return style;
};