// Writes generated/site.css: all style files of the site (src/styles/style-files.js) in one stylesheet, which
// pages/_app.js imports. LESS is compiled here, because Next does not know it, and the addresses of pictures
// and fonts are rewritten so that they still point at the original files.
const fs = require("fs");
const path = require("path");
const less = require("less");

const stylesDir = path.resolve(__dirname, "../src/styles");
const outDir = path.resolve(__dirname, "../generated");
const files = require("../src/styles/style-files").map(name =>
  name.startsWith(".") ? path.resolve(stylesDir, name) : require.resolve(name));

// A file of src/styles that is neither in the list nor imported by another one would silently be left out
const lessFiles = fs.readdirSync(stylesDir).filter(name => name.endsWith(".less"));
const imported = new Set(lessFiles.flatMap(name =>
  [...fs.readFileSync(path.join(stylesDir, name), "utf8").matchAll(/^\s*@import\s+(?:\([^)]*\)\s*)?["']([^"']+)["']/gm)].map(found => found[1])));
const forgotten = lessFiles.filter(name => !files.includes(path.join(stylesDir, name)) && !imported.has(name));
if (forgotten.length) {
  console.error("css: not in the list of src/styles/style-files.js:\n  " + forgotten.join("\n  "));
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });
Promise.all(
  files.map(async file => {
    const source = fs.readFileSync(file, "utf8");
    const css = /\.less$/.test(file)
      ? (await less.render(source, { filename: file, strictMath: true, rewriteUrls: "all" })).css
      : source;
    return css.replace(/url\((['"]?)([^'")]+)\1\)/g, (all, quote, address) => {
      if (/^(data:|https?:|\/|#)/.test(address)) return all;
      return "url(" + quote + path.relative(outDir, path.resolve(path.dirname(file), address)).replace(/\\/g, "/") + quote + ")";
    });
  })
).then(parts => {
  const css = parts.join("\n");
  fs.writeFileSync(path.join(outDir, "site.css"), css);
  console.log("css:", files.length, "files ->", Math.round(css.length / 1024) + " KB");
}).catch(error => {
  console.error(error);
  process.exit(1);
});
