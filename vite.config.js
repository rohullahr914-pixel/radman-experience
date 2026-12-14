/* global process */
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { generateSeoHtml } from "./seo-plugin";
export default defineConfig(({ mode }) => ({
  plugins: [react(), generateSeoHtml(loadEnv(mode, process.cwd(), ""))],
  publicDir: "radman-public",
  build: { chunkSizeWarningLimit: 1300 },
  server: {
    host: "127.0.0.1",
    fs: {
      deny: [
        ".env",
        ".env.*",
        "*.crt",
        "*.pem",
        "**/.git/**",
        "**/assist/**",
        "**/tmp/**",
        "**/public/**",
        "**/portfolio-itom/**",
      ],
    },
  },
}));
