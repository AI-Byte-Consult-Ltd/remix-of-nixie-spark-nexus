import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// Build of the Google Play app (Capacitor webDir dist-app): only the app
// entry (app.html -> src/app-native), no website pages and no public/ files.
// scripts/prepare-native-app.mjs renames app.html to index.html afterwards.
export default defineConfig({
  base: "./",
  publicDir: false,
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  build: {
    outDir: "dist-app",
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: { input: path.resolve(__dirname, "app.html") },
  },
});
