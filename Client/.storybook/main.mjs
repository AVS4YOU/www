// Storybook of the site's components. The Vite framework is used, not the webpack one: @storybook/nextjs brings
// html-webpack-plugin and through it an old domutils with known vulnerabilities.
// What webpack does for the site in next.config.js, and Vite does not know about, is in viteFinal.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import commonJsSources from "./commonjs-sources.mjs";
import siteReact from "./site-react.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const posix = file => file.replaceAll("\\", "/");

// The address of Open Sans is written once, in pages/_document.js
const fontLink = () => {
  const found = /const FONTS = "([^"]+)"/.exec(fs.readFileSync(path.join(root, "pages/_document.js"), "utf8"));
  if (!found) throw new Error(".storybook/main.mjs: no FONTS in pages/_document.js, the stories would have no font");
  return `<link href="${found[1]}" rel="stylesheet" />`;
};

// Folders of this project that change on every build. Absolute paths: a pattern like "**/.claude/**" would also
// match a whole checkout inside .claude/worktrees, and nothing there would reload.
const notWatched = [".next", "out", "storybook-static", ".cache", ".claude"].map(folder => posix(path.join(root, folder)));
const isNotWatched = file => notWatched.some(folder => posix(file) === folder || posix(file).startsWith(folder + "/"));

// For the search of libraries in viteFinal: the .js files of the site have JSX
const jsxInJs = {
  name: "jsx-in-js",
  load(id) {
    const file = id.split("?")[0];
    if (!file.endsWith(".js") || /[\\/]node_modules[\\/]/.test(file) || !posix(file).startsWith(posix(root) + "/")) return null;
    return { code: fs.readFileSync(file, "utf8"), moduleType: "jsx" };
  },
};

export default {
  framework: "@storybook/nextjs-vite",
  stories: ["../stories/**/*.stories.js"],
  // The copies of the pictures that ImageGQL asks for, at the address the site has them
  staticDirs: [{ from: "../.cache/pictures", to: "/_next/static/pictures" }],
  core: { disableTelemetry: true },
  previewHead: head => `${head || ""}\n${fontLink()}`,
  viteFinal: config => {
    config.plugins = [siteReact(), commonJsSources(root), ...(config.plugins || [])];
    config.server = { ...config.server, watch: { ...config.server?.watch, ignored: [].concat(config.server?.watch?.ignored ?? [], isNotWatched) } };
    // The dev server looks through the sources for the libraries they use before it starts. If it cannot read
    // them, it finds the libraries one by one later and reloads the page with errors.
    const forScan = config.optimizeDeps?.rolldownOptions;
    config.optimizeDeps = { ...config.optimizeDeps, rolldownOptions: { ...forScan, plugins: [jsxInJs, forScan?.plugins] } };
    // public/ is a link to static/, 140 MB of downloads that no story needs
    config.publicDir = false;
    return config;
  },
};
