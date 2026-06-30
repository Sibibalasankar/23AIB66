import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    port: 3000,
    proxy: {
      "/evaluation-service": {
        target: "http://4.224.186.213",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});