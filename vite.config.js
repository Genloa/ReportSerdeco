import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: "reportserdeco.local", // Nombre de dominio local
    port: 5173,
    allowedHosts: ["reportserdeco.local"], // Agregamos el dominio permitido
  },
  plugins: [react()],
});
