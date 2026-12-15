import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { membersApi } from "./dev/membersApi.js";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), membersApi()],
});
