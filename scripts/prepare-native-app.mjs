// After `vite build --config vite.app.config.ts`: dist-app/app.html becomes the app's index.html.
import { existsSync, renameSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const out = "dist-app";
if (!existsSync(join(out, "app.html"))) {
  console.error("prepare-native-app: dist-app/app.html missing, run the app build first");
  process.exit(1);
}
renameSync(join(out, "app.html"), join(out, "index.html"));
const size = (dir) => readdirSync(dir).reduce((n, f) => {
  const p = join(dir, f);
  const s = statSync(p);
  return n + (s.isDirectory() ? size(p) : s.size);
}, 0);
console.log(`prepare-native-app: dist-app ${(size(out) / 1e6).toFixed(1)} MB`);
