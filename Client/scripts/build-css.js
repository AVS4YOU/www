// Writes generated/site.css: all style files of the site (src/styles/style-files.js) in one stylesheet, which
// pages/_app.js imports. SCSS is compiled here, file by file in the order of that list, and the addresses of
// pictures and fonts are rewritten so that they still point at the original files. A url() is relative to the
// file of the list that the CSS comes from: all of them are in src/styles, like the mixins they include.
const fs = require("fs");
const path = require("path");
const sass = require("sass");

const stylesDir = path.resolve(__dirname, "../src/styles");
const outDir = path.resolve(__dirname, "../generated");
const files = require("../src/styles/style-files").map(name =>
  name.startsWith(".") ? path.resolve(stylesDir, name) : require.resolve(name));

// A file of src/styles that is neither in the list nor imported by another one would silently be left out
const scssFiles = fs.readdirSync(stylesDir).filter(name => name.endsWith(".scss"));
const used = new Set(scssFiles.flatMap(name =>
  [...fs.readFileSync(path.join(stylesDir, name), "utf8").matchAll(/^\s*@(?:use|forward)\s+["']([^"']+)["']/gm)].map(found => found[1] + ".scss")));
const forgotten = scssFiles.filter(name => !files.includes(path.join(stylesDir, name)) && !used.has(name));
if (forgotten.length) {
  console.error("css: not in the list of src/styles/style-files.js:\n  " + forgotten.join("\n  "));
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });
try {
  const parts = files.map(file => {
    const css = /\.scss$/.test(file)
      // charset: false, or a file with a letter outside ASCII puts "@charset" into the middle of the stylesheet
      ? sass.compile(file, { charset: false }).css
      : fs.readFileSync(file, "utf8");
    return css.replace(/url\((['"]?)([^'")]+)\1\)/g, (all, quote, address) => {
      if (/^(data:|https?:|\/|#)/.test(address)) return all;
      return "url(" + quote + path.relative(outDir, path.resolve(path.dirname(file), address)).replace(/\\/g, "/") + quote + ")";
    });
  });
  const css = parts.join("\n");
  fs.writeFileSync(path.join(outDir, "site.css"), css);
  console.log("css:", files.length, "files ->", Math.round(css.length / 1024) + " KB");
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
