import "@testing-library/jest-dom";
import { afterEach, vi } from "vitest";

// Remove any fake fetch we installed so tests don't leak into each other.
afterEach(() => {
  vi.unstubAllGlobals();
});