import { vi } from "vitest";

// jsdom does not implement matchMedia, which PrimeVue 4 components (e.g. Select)
// rely on for responsive behaviour. Provide a minimal stub for the test env.
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }),
});
