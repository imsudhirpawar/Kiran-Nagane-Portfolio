import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  define: { __PORTFOLIO_ONLINE__: JSON.stringify(Boolean(process.env.NETLIFY)) },
  build: {
    rollupOptions: {
      input: {
        portfolio: fileURLToPath(new URL("./index.html", import.meta.url)),
        studio: fileURLToPath(new URL("./imsudhirpawar/index.html", import.meta.url)),
      },
    },
  },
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
