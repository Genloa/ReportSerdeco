import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  server: {
    host: "10.200.10.40",
    allowedHosts: ["10.200.10.40"],
  },
  plugins: [react()],
});
