import { defineConfig } from "vite";

const proxy = {
  "/api": process.env.API_PROXY_TARGET || "http://127.0.0.1:5000",
};

export default defineConfig({
  server: { proxy },
  preview: { proxy },
});
