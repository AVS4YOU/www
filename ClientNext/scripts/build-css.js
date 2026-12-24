// Writes generated/site.css: every style file that the pages and components of ../Client
// import, in one stylesheet. Gatsby does the same: it joins the styles of all pages and puts the
// result into every page, so a rule written for one page also reaches the others (the home page
// on a phone takes the size of its heading from avs-special-offer.less). The order below is the
// order of the files inside the Gatsby stylesheet; with another order such rules can win or lose.
// LESS is compiled with the options of gatsby-plugin-less (gatsby-config.js), and the addresses of
// pictures and fonts are rewritten so that they still point at the original files.
const fs = require("fs");
const path = require("path");
const less = require("less");

const client = path.resolve(__dirname, "../../Client/src");
const slick = path.dirname(require.resolve("slick-carousel/slick/slick.css"));
const outDir = path.resolve(__dirname, "../generated");
const files = [
  "styles/video-editor-maker-tools.less",
  "styles/youtube-video-editor.less",
  "components/layout.css",
  "styles/common.less",
  "styles/error404page.less",
  "styles/about-us.less",
  "styles/advent-calendar.less",
  "styles/affiliates.less",
  "styles/avs-video-converter.less",
  path.join(slick, "slick.css"),
  path.join(slick, "slick-theme.css"),
  "styles/avs-special-offer.less",
  "styles/download.less",
  "styles/education.less",
  "styles/installed-audio-editor.less",
  "styles/installed-pack.less",
  "styles/installed-video-converter.less",
  "styles/installed-audio-converter.less",
  "styles/installed-video-editor.less",
  "styles/installed-video-remaker.less",
  "styles/privacy.less",
  "styles/partners.less",
  "styles/register.less",
  "styles/support.less",
  "styles/uninstall-offer.less",
  "styles/upgrade-now.less",
].map(name => path.resolve(client, name));

// a style file that a page imports but this list does not know would silently be left out
const imported = new Set();
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).forEach(entry => {
  const file = path.join(dir, entry.name);
  if (entry.isDirectory()) return entry.name === "images" ? null : walk(file);
  if (!/\.jsx?$/.test(entry.name)) return;
  (fs.readFileSync(file, "utf8").match(/^import\s+["'][^"']+\.(?:less|css)["']/gm) || []).forEach(found => {
    const address = found.replace(/^import\s+["']|["']$/g, "");
    imported.add(address.startsWith(".") ? path.resolve(dir, address) : require.resolve(address));
  });
});
walk(client);
const unknown = [...imported].filter(file => !files.includes(file));
if (unknown.length) {
  console.error("css: not in the list of scripts/build-css.js:\n  " + unknown.join("\n  "));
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
