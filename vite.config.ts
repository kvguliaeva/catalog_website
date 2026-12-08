import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: process.env.SITE_BASE || "/catalog_website/",
  plugins: [react()],
  publicDir: ".generated",
  build: { target: "es2022", sourcemap: false },
});
