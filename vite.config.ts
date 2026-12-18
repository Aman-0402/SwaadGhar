import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

// Content Security Policy, added to the built page only (the dev server needs inline scripts).
const csp: Plugin = {
  name: "csp",
  apply: "build",
  transformIndexHtml: () => [{
    tag: "meta",
    injectTo: "head-prepend",
    attrs: {
      "http-equiv": "Content-Security-Policy",
      content: "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'",
    },
  }],
};

export default defineConfig(({ command }) => ({
  // GitHub Pages serves the site under /SwaadGhar/.
  base: command === "build" ? "/SwaadGhar/" : "/",
  plugins: [react(), tailwindcss(), csp],
  server: { port: 5183 },
}));
