import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// Três páginas: a inicial (/), "Solução" (/solucao/) e "Como funciona" (/como-funciona/)
const raiz = (p) => fileURLToPath(new URL(p, import.meta.url));
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: raiz("./index.html"),
        comoFunciona: raiz("./como-funciona/index.html"),
        solucao: raiz("./solucao/index.html"),
      },
    },
  },
});
