import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

process.env.BROWSER = process.env.BROWSER || "chrome";

export default defineConfig({
  plugins: [react()],
  server: {
    open: true
  }
});
