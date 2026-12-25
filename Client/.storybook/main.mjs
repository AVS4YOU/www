// Storybook of the site's components. The Vite framework is used, not the webpack one: @storybook/nextjs brings
// html-webpack-plugin and through it an old domutils with known vulnerabilities.
// What webpack does for the site in next.config.js, and Vite does not know about, is in viteFinal.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import commonJsSources from "./commonjs-sources.mjs";
import siteReact from "./site-react.mjs";
import siteData from "./site-data.mjs";
import standIns from "./stand-ins.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const posix = file => file.replaceAll("\\", "/");

// The address of Open Sans is written once, in pages/_document.js
const fontLink = () => {
  const found = /const FONTS = "([^"]+)"/.exec(fs.readFileSync(path.join(root, "pages/_document.js"), "utf8"));
  if (!found) throw new Error(".storybook/main.mjs: no FONTS in pages/_document.js, the stories would have no font");
  return `<link href="${found[1]}" rel="stylesheet" />`;
};

// The fonts of the seasonal banners. The site links each only while its campaign is on, the stories always
const bannerFontsLink = () => {
  const families = fs.readFileSync(path.join(root, "src/components/promo-banners/campaigns.js"), "utf8").match(/(?<=")family=[^"]+(?=")/g) || [];
  return families.length > 0 ? `<link href="https://fonts.googleapis.com/css2?${[...families, "display=swap"].join("&")}" rel="stylesheet" />` : "";
};

// The browser itself refuses every address but this one and the fonts. So no story can send a form to the API or
// load analytics, whatever its component does.
const POLICY = [
  "default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob:",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "frame-src data:",
  "form-action 'none'",
].join("; ");

const baseModules = [...fs.readFileSync(path.join(root, "src/styles/base-modules.js"), "utf8").matchAll(/^import "\.\.\/(.+)";/gm)].map(match => `/src/${match[1]}`);
const isBaseStyle = id => ["/generated/site.css", ...baseModules].some(file => id.replaceAll("\\", "/").split("?")[0].endsWith(file));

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
  // The copies of the pictures that ImageGQL asks for, at the address the site has them. Storybook adds public/ by
  // itself, at "/": it is a link to static/, 140 MB of downloads that no story needs
  staticDirs: dirs => [...dirs.filter(({ to }) => to !== "/"), { from: "../.cache/pictures", to: "/_next/static/pictures" }],
  core: { disableTelemetry: true },
  previewHead: head => [`<meta http-equiv="Content-Security-Policy" content="${POLICY}" />`, head, fontLink(), bannerFontsLink()].filter(Boolean).join("\n"),
  viteFinal: config => {
    config.plugins = [siteReact(), siteData(), standIns(root), commonJsSources(root), ...(config.plugins || [])];
    config.server = { ...config.server, watch: { ...config.server?.watch, ignored: [].concat(config.server?.watch?.ignored ?? [], isNotWatched) } };
    // The dev server looks through the sources for the libraries they use before it starts. If it cannot read
    // them, it finds the libraries one by one later and reloads the page with errors.
    const forScan = config.optimizeDeps?.rolldownOptions;
    config.optimizeDeps = { ...config.optimizeDeps, rolldownOptions: { ...forScan, plugins: [jsxInJs, forScan?.plugins] } };
    config.publicDir = false;
    // The build may put a style into a file of its own, which then loads too late. These stay in one file, in the
    // order of preview.js: the global styles, then the modules that src/styles/base-modules.js lists.
    const { rolldownOptions } = (config.build ??= {});
    config.build.rolldownOptions = { ...rolldownOptions, output: { ...rolldownOptions?.output, codeSplitting: { groups: [{ name: "base-styles", test: isBaseStyle }] } } };
    return config;
  },
};
