import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Library build, used when publishing the package standalone.
// During development the package is consumed directly from src/ via the
// workspace link, so this build is not needed for the app or Storybook.
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: "src/index.ts",
      formats: ["es"],
      fileName: "index",
    },
    cssCodeSplit: false,
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime", "react-dom/client"],
    },
  },
});
