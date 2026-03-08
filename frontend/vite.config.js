import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/",
  server: {
    port: 3000,
    proxy: {
      // In dev, proxy /.netlify/functions/* → netlify dev (port 8888)
      // Run: netlify dev   (instead of just npm run dev)
      // netlify dev starts both Vite AND the functions server together automatically
    },
  },
  build: {
    outDir: "dist",
  },
});
