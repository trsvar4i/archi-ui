import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // Relative asset paths let the build run from any GitHub Pages sub-path (/archi-ui/).
  base: "./",
  test: {
    include: ["tests/**/*.test.ts"],
  },
});
