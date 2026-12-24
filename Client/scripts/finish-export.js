// Runs after `next build` and puts right three things that Next has no setting for.
//
// 1. Next always calls two of its own files _buildManifest.js and _ssgManifest.js.
// The site lowercases the path of a request and S3 does not, so under those names they would never open:
// the files are renamed, and so are their addresses in the pages.
//
// 2. The not-found page is served at /404 and /404.html in every locale, the second as a file of that name
// (404.html, de/404.html): the hosting shows it for an unknown address. Next writes a folder 404.html/ with
// index.html in it for a locale and only 404/index.html for English.
//
// 3. Next still copies a folder called static/ to out/static/, as it did before it had public/. Our static/ is
// in out/ already, at the root (scripts/link-static.js), so the second copy is deleted.
const fs = require("fs");
const path = require("path");

const out = path.resolve(__dirname, "../out");
const NEXT_FILES = /_next\/static\/[^"'\/\\]+\/_[A-Za-z]+Manifest\.js/g;

fs.rmSync(path.join(out, "static"), { recursive: true, force: true });

const built = path.join(out, "_next/static");
fs.readdirSync(built, { withFileTypes: true }).filter(entry => entry.isDirectory()).forEach(({ name: dir }) => {
  fs.readdirSync(path.join(built, dir)).filter(name => /^_\w+Manifest\.js$/.test(name)).forEach(name =>
    fs.renameSync(path.join(built, dir, name), path.join(built, dir, name.toLowerCase())));
});

let pages = 0;
const visit = dir => fs.readdirSync(dir, { withFileTypes: true }).forEach(entry => {
  const file = path.join(dir, entry.name);
  if (entry.isDirectory()) return entry.name === "_next" ? null : visit(file);
  if (!entry.name.endsWith(".html")) return;
  const html = fs.readFileSync(file, "utf8");
  const changed = html.replace(NEXT_FILES, address => address.toLowerCase());
  if (changed !== html) { fs.writeFileSync(file, changed); pages++; }
});
visit(out);

fs.copyFileSync(path.join(out, "404/index.html"), path.join(out, "404.html"));
let notFoundPages = 1;
fs.readdirSync(out).map(name => path.join(out, name, "404.html")).filter(dir => fs.existsSync(path.join(dir, "index.html"))).forEach(dir => {
  const html = fs.readFileSync(path.join(dir, "index.html"));
  fs.rmSync(dir, { recursive: true });
  fs.writeFileSync(dir, html);
  notFoundPages++;
});

console.log("finish: lower-case names of Next's manifests in", pages, "pages;", notFoundPages, "files 404.html");
