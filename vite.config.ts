import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "portfolio-deployed-commit",
      apply: "build",
      generateBundle() {
        const commit = process.env.COMMIT_REF;
        if (process.env.NETLIFY && commit) {
          this.emitFile({ type: "asset", fileName: "portfolio-version.json", source: JSON.stringify({ commit }) });
        }
      },
    },
  ],
});
