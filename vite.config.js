import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom", // simulates a browser for component tests
    globals: true, // lets us use describe/it/expect without importing
    setupFiles: "./src/setupTests.js",
  },
});