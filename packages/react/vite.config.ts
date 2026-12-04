import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: "src/index.tsx",
      formats: ["es"],
      fileName: () => "index.js",
    },
    rolldownOptions: {
      external: ["react", "react/jsx-runtime", "react/jsx-dev-runtime"],
      output: { preserveModules: true },
    },
  },
});
