// GitHub Pages serves 404.html for unknown paths. Copying the app shell there
// lets the React router show the styled 404 page instead of GitHub's default.
import { copyFileSync } from "node:fs";

copyFileSync("dist/index.html", "dist/404.html");
console.log("postbuild: wrote dist/404.html");
