import { defineConfig } from "vitest/config";
export default defineConfig({
  base: "/si649-exam-practice/",
  server: {
    watch: {
      ignored: [
        "**/qa/**",
        "**/playwright-report/**",
        "**/test-results/**",
        "**/review/**",
      ],
    },
  },
  build: { target: "es2022", chunkSizeWarningLimit: 1500 },
  test: { include: ["tests/**/*.test.ts"], environment: "node" },
});
